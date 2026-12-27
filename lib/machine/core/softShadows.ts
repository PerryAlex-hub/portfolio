import { ShaderChunk } from "three";

const LOOKUP = /(uv -= f \* texelSize;\s*)(shadow = \([\s\S]*?\( 1\.0 \/ 9\.0 \);)/;

const CORNERS = `
  float corners = texture2DCompare( shadowMap, uv - texelSize, shadowCoord.z )
    + texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z )
    + texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z )
    + texture2DCompare( shadowMap, uv + 2.0 * texelSize, shadowCoord.z );
`;

export function skipEvenShadows() {
  ShaderChunk.shadowmap_pars_fragment = ShaderChunk.shadowmap_pars_fragment.replace(
    LOOKUP,
    `$1${CORNERS}if ( corners == 0.0 || corners == 4.0 ) shadow = corners * 0.25; else { $2 }`,
  );
}
