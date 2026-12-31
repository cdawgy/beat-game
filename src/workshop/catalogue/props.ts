import { Mesh } from 'three'
import { createPropMaterials } from '../../scene/world/instances'
import type { Prop } from '../../scene/world/parts'
import { everyRealm, type Realm } from '../../world/realms'
import { exhibitOf } from './frames'
import type { Entry, Exhibit } from './types'

const modules = import.meta.glob<Record<string, (hex: string) => Prop>>('../../scene/world/props/*.ts', { eager: true })

const realmOfFile = (file: string) => everyRealm.find(({ id }) => file === `${id}Props`)
const sampleColours: Record<string, string> = { grassTuft: '#8a9a34', wildflower: '#e8e0a0', giantMushroom: '#a848d8', smallMushrooms: '#c05af0' }
const anyColour = '#9a9a9a'

const createPropExhibit = (create: () => Prop): Exhibit => {
  const { solid, glow } = create()
  const materials = createPropMaterials()
  const meshes = [solid && new Mesh(solid, materials.solid), glow && new Mesh(glow, materials.glow)].filter((mesh) => mesh !== null)
  return exhibitOf(meshes, ({ beatPulse }) => materials.glow.color.setScalar(0.85 + beatPulse * 0.5))
}

export const worldGroupOf = (realm: Realm | undefined) => `World: ${realm?.name ?? 'Arenas and others'}`

const spaced = (name: string) => name.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`).replace(/^./, (letter) => letter.toUpperCase())

export const propEntries = (): Entry[] =>
  Object.entries(modules).flatMap(([path, exported]) => {
    const file = path.split('/').pop()!.replace('.ts', '')
    const realm = realmOfFile(file)
    return Object.entries(exported)
      .filter(([, create]) => typeof create === 'function')
      .map(([name, create]) => ({
        id: `prop.${name}`,
        name: spaced(name),
        group: worldGroupOf(realm),
        kind: 'world',
        sourceFile: path.replace('../../', 'src/'),
        soundIds: [],
        states: [],
        realm,
        make: () => createPropExhibit(() => create(sampleColours[name] ?? anyColour)),
      }))
  })
