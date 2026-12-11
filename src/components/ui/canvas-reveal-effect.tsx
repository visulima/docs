"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { FC, JSX } from "react";
import { useMemo, useRef } from "react";
import type { BufferGeometry, Mesh } from "three";
import { CustomBlending, GLSL3, OneFactor, ShaderMaterial as ThreeShaderMaterial, SrcAlphaFactor, Vector2, Vector3 } from "three";

import { cn } from "@/lib/utils";

const defaultCenter: ("x" | "y")[] = ["x", "y"];
const defaultDotColors = [[0, 0, 0]];
const defaultDotOpacities = [0.04, 0.04, 0.04, 0.04, 0.04, 0.08, 0.08, 0.08, 0.08, 0.14];
const defaultRevealColors = [[0, 255, 255]];
const defaultRevealOpacities = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1];

interface DotMatrixProperties {
    center?: ("x" | "y")[];
    colors?: number[][];
    dotSize?: number;
    opacities?: number[];
    shader?: string;
    totalSize?: number;
}

type Uniform =
    | { type: "uniform1f"; value: number }
    | { type: "uniform1fv"; value: number[] }
    | { type: "uniform2f" | "uniform3f"; value: number[] }
    | { type: "uniform3fv"; value: number[][] };

type Uniforms = Record<string, Uniform>;

interface PreparedUniform {
    type?: string;
    value: unknown;
}

const prepareUniform = (uniformName: string, uniform: Uniform): PreparedUniform | undefined => {
    switch (uniform.type) {
        case "uniform1f": {
            return { type: "1f", value: uniform.value };
        }
        case "uniform1fv": {
            return { type: "1fv", value: uniform.value };
        }
        case "uniform2f": {
            return {
                type: "2f",
                value: new Vector2().fromArray(uniform.value),
            };
        }
        case "uniform3f": {
            return {
                type: "3f",
                value: new Vector3().fromArray(uniform.value),
            };
        }
        case "uniform3fv": {
            return {
                type: "3fv",
                value: uniform.value.map((v: number[]) => new Vector3().fromArray(v)),
            };
        }
        default: {
            // eslint-disable-next-line no-console -- surfaces an invalid uniform config, as in the upstream component
            console.error(`Invalid uniform type for '${uniformName}'.`);

            return undefined;
        }
    }
};

const ShaderMaterial = ({ maxFps = 60, source, uniforms }: { maxFps?: number; source: string; uniforms: Uniforms }): JSX.Element => {
    const { size } = useThree();
    const reference = useRef<Mesh<BufferGeometry, ThreeShaderMaterial>>(null);
    let lastFrameTime = 0;

    useFrame(({ clock }) => {
        if (!reference.current) {
            return;
        }

        const timestamp = clock.getElapsedTime();

        if (timestamp - lastFrameTime < 1 / maxFps) {
            return;
        }

        lastFrameTime = timestamp;

        const timeLocation = reference.current.material.uniforms.u_time;

        timeLocation.value = timestamp;
    });

    const getUniforms = (): Record<string, PreparedUniform> => {
        const preparedUniforms: Record<string, PreparedUniform> = {};

        for (const [uniformName, uniform] of Object.entries(uniforms)) {
            const prepared = prepareUniform(uniformName, uniform);

            if (prepared) {
                preparedUniforms[uniformName] = prepared;
            }
        }

        preparedUniforms["u_time"] = { type: "1f", value: 0 };
        preparedUniforms["u_resolution"] = {
            value: new Vector2(size.width * 2, size.height * 2),
        }; // Initialize u_resolution

        return preparedUniforms;
    };

    // Shader material
    const material = useMemo(() => {
        const materialObject = new ThreeShaderMaterial({
            blendDst: OneFactor,
            blending: CustomBlending,
            blendSrc: SrcAlphaFactor,
            fragmentShader: source,
            glslVersion: GLSL3,
            uniforms: getUniforms(),
            vertexShader: `
      precision mediump float;
      in vec2 coordinates;
      uniform vec2 u_resolution;
      out vec2 fragCoord;
      void main(){
        float x = position.x;
        float y = position.y;
        gl_Position = vec4(x, y, 0.0, 1.0);
        fragCoord = (position.xy + vec2(1.0)) * 0.5 * u_resolution;
        fragCoord.y = u_resolution.y - fragCoord.y;
      }
      `,
        });

        return materialObject;
        // eslint-disable-next-line react-hooks/exhaustive-deps -- the material is rebuilt only on resize/source change; uniforms are read once at creation and u_time is updated per frame
    }, [size.width, size.height, source]);

    return (
        <mesh ref={reference}>
            {/* eslint-disable-next-line react/no-unknown-property -- react-three-fiber intrinsic prop */}
            <planeGeometry args={[2, 2]} />
            {/* eslint-disable-next-line react/no-unknown-property -- react-three-fiber intrinsic props */}
            <primitive attach="material" object={material} />
        </mesh>
    );
};

const Shader: FC<{
    maxFps?: number;
    source: string;
    uniforms: Uniforms;
}> = ({ maxFps = 60, source, uniforms }) => (
    <Canvas className="absolute inset-0 h-full w-full">
        <ShaderMaterial maxFps={maxFps} source={source} uniforms={uniforms} />
    </Canvas>
);

const DotMatrix: FC<DotMatrixProperties> = ({
    center = defaultCenter,
    colors = defaultDotColors,
    dotSize = 2,
    opacities = defaultDotOpacities,
    shader = "",
    totalSize = 4,
}) => {
    const uniforms = useMemo((): Uniforms => {
        let colorsArray = [colors[0], colors[0], colors[0], colors[0], colors[0], colors[0]];

        if (colors.length === 2) {
            colorsArray = [colors[0], colors[0], colors[0], colors[1], colors[1], colors[1]];
        } else if (colors.length === 3) {
            colorsArray = [colors[0], colors[0], colors[1], colors[1], colors[2], colors[2]];
        }

        return {
            u_colors: {
                type: "uniform3fv",
                value: colorsArray.map((color) => [color[0] / 255, color[1] / 255, color[2] / 255]),
            },
            u_dot_size: {
                type: "uniform1f",
                value: dotSize,
            },
            u_opacities: {
                type: "uniform1fv",
                value: opacities,
            },
            u_total_size: {
                type: "uniform1f",
                value: totalSize,
            },
        };
    }, [colors, opacities, totalSize, dotSize]);

    return (
        <Shader
            maxFps={60}
            source={`
        precision mediump float;
        in vec2 fragCoord;

        uniform float u_time;
        uniform float u_opacities[10];
        uniform vec3 u_colors[6];
        uniform float u_total_size;
        uniform float u_dot_size;
        uniform vec2 u_resolution;
        out vec4 fragColor;
        float PHI = 1.61803398874989484820459;
        float random(vec2 xy) {
            return fract(tan(distance(xy * PHI, xy) * 0.5) * xy.x);
        }
        float map(float value, float min1, float max1, float min2, float max2) {
            return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
        }
        void main() {
            vec2 st = fragCoord.xy;
            ${center.includes("x") ? "st.x -= abs(floor((mod(u_resolution.x, u_total_size) - u_dot_size) * 0.5));" : ""}
            ${center.includes("y") ? "st.y -= abs(floor((mod(u_resolution.y, u_total_size) - u_dot_size) * 0.5));" : ""}
      float opacity = step(0.0, st.x);
      opacity *= step(0.0, st.y);

      vec2 st2 = vec2(int(st.x / u_total_size), int(st.y / u_total_size));

      float frequency = 5.0;
      float show_offset = random(st2);
      float rand = random(st2 * floor((u_time / frequency) + show_offset + frequency) + 1.0);
      opacity *= u_opacities[int(rand * 10.0)];
      opacity *= 1.0 - step(u_dot_size / u_total_size, fract(st.x / u_total_size));
      opacity *= 1.0 - step(u_dot_size / u_total_size, fract(st.y / u_total_size));

      vec3 color = u_colors[int(show_offset * 6.0)];

      ${shader}

      fragColor = vec4(color, opacity);
      fragColor.rgb *= fragColor.a;
        }`}
            uniforms={uniforms}
        />
    );
};

const CanvasRevealEffect = ({
    animationSpeed = 0.4,
    colors = defaultRevealColors,
    containerClassName,
    dotSize = 2,
    opacities = defaultRevealOpacities,
    showGradient = true,
}: {
    /**
     * 0.1 - slower
     * 1.0 - faster
     */
    animationSpeed?: number;
    colors?: number[][];
    containerClassName?: string;
    dotSize?: number;
    opacities?: number[];
    showGradient?: boolean;
}): JSX.Element => (
    <div className={cn("relative h-full w-full bg-white", containerClassName)}>
        <div className="h-full w-full">
            <DotMatrix
                center={["x", "y"]}
                colors={colors}
                dotSize={dotSize}
                opacities={opacities}
                shader={`
              float animation_speed_factor = ${animationSpeed.toFixed(1)};
              float intro_offset = distance(u_resolution / 2.0 / u_total_size, st2) * 0.01 + (random(st2) * 0.15);
              opacity *= step(intro_offset, u_time * animation_speed_factor);
              opacity *= clamp((1.0 - step(intro_offset + 0.1, u_time * animation_speed_factor)) * 1.25, 1.0, 1.25);
            `}
            />
        </div>
        {showGradient && <div className="absolute inset-0 bg-linear-to-t from-gray-950 to-84%" />}
    </div>
);

export default CanvasRevealEffect;
