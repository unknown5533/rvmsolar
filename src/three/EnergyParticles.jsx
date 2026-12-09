
import { useMemo } from 'react'

export default function EnergyParticles({
  count = 70,
  area = [5.7, 5.6, 2.6]
}) {
  const [width, height, depth] = area

  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const x = ((i * 157 + 31) % 101) / 100
      const y = ((i * 223 + 19) % 97) / 96
      const z = ((i * 181 + 7) % 89) / 88

      values[i * 3] = (x - 0.5) * width
      values[i * 3 + 1] = (y - 0.5) * height
      values[i * 3 + 2] = (z - 0.5) * depth
    }

    return values
  }, [count, width, height, depth])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#b8f667"
        size={0.025}
        transparent
        opacity={0.72}
        sizeAttenuation
      />
    </points>
  )
}
