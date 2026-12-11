/**
 * ===========================================================================
 *    DELETE THIS ENTIRE FILE WHEN BUILDING YOUR OWN SCENE
 * ===========================================================================
 *
 * This file contains:
 * - Demo API key (for testing without your own key)
 * - Demo scene visuals (floor, signs, metrics board)
 *
 * None of this is needed for visitor tracking to work.
 * Just delete this file and use your own API key in index.ts
 *
 * ===========================================================================
 */

import {
  engine,
  Transform,
  MeshRenderer,
  MeshCollider,
  Material,
  TextShape,
  pointerEventsSystem,
  InputAction,
  PlayerIdentityData,
  executeTask
} from '@dcl/sdk/ecs'
import { Color4, Vector3, Quaternion } from '@dcl/sdk/math'
import { openExternalUrl } from '~system/RestrictedActions'
import { getSceneBounds, getParcelRects, isPlayerInBounds, getPlayerPosition } from '@thestatic-tv/dcl-sdk'
import { staticTV } from './index'

// ===========================================================================
// DEMO KEY - Delete getDemoKey and just use your key directly in index.ts
// ===========================================================================
const decodeB64 = (s: string): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
  let r = ''
  for (let i = 0; i < s.length; i += 4) {
    const a = chars.indexOf(s[i]), b = chars.indexOf(s[i + 1])
    const c = chars.indexOf(s[i + 2]), d = chars.indexOf(s[i + 3])
    r += String.fromCharCode((a << 2) | (b >> 4))
    if (c !== -1) r += String.fromCharCode(((b & 15) << 4) | (c >> 2))
    if (d !== -1) r += String.fromCharCode(((c & 3) << 6) | d)
  }
  return r
}

const demoConfig = { id: 'free-demo-key', data: 'AhEJFnJdUVpbTF0HT1IWAQYfVFZUWhVaUU5TQAFUHgYEXFYVDQ==' }

const decodeDemoKey = (): string => {
  const decoded = decodeB64(demoConfig.data)
  let result = ''
  for (let i = 0; i < decoded.length; i++) {
    result += String.fromCharCode(decoded.charCodeAt(i) ^ demoConfig.id.charCodeAt(i % demoConfig.id.length))
  }
  return result
}

export const getDemoKey = (userKey: string): string => {
  if (userKey && !userKey.includes('your_key') && !userKey.includes('YOUR_')) return userKey
  return decodeDemoKey()
}

// ===========================================================================
// DEMO VISUALS - All of this is just for the demo scene
// ===========================================================================
const COLORS = {
  cyan: Color4.create(0, 0.9, 0.9, 1),
  cyanGlow: Color4.create(0, 0.4, 0.4, 1),
  darkPanel: Color4.create(0.08, 0.08, 0.1, 1),
  green: Color4.create(0, 1, 0.5, 1),
  greenGlow: Color4.create(0, 0.5, 0.25, 1),
  red: Color4.create(1, 0.2, 0.2, 1),
  redGlow: Color4.create(0.5, 0.1, 0.1, 1),
  yellow: Color4.create(1, 0.85, 0, 1),
  white: Color4.create(1, 1, 1, 1)
}

// Floor
const floor = engine.addEntity()
Transform.create(floor, { position: Vector3.create(8, 0, 8), scale: Vector3.create(16, 0.1, 16) })
MeshRenderer.setBox(floor)
MeshCollider.setBox(floor)
Material.setPbrMaterial(floor, { albedoColor: COLORS.darkPanel })

// Welcome Sign
const signBack = engine.addEntity()
Transform.create(signBack, { position: Vector3.create(8, 3.5, 14), scale: Vector3.create(10, 4, 0.15) })
MeshRenderer.setBox(signBack)
Material.setPbrMaterial(signBack, { albedoColor: COLORS.darkPanel })

const signFrame = engine.addEntity()
Transform.create(signFrame, { position: Vector3.create(8, 3.5, 14.1), scale: Vector3.create(10.2, 4.2, 0.05) })
MeshRenderer.setBox(signFrame)
Material.setPbrMaterial(signFrame, { albedoColor: COLORS.cyan, emissiveColor: COLORS.cyanGlow, emissiveIntensity: 2 })

const titleText = engine.addEntity()
Transform.create(titleText, { position: Vector3.create(8, 4.5, 13.8) })
TextShape.create(titleText, { text: 'thestatic.tv', fontSize: 4, textColor: COLORS.cyan, width: 12 })

const subtitleText = engine.addEntity()
Transform.create(subtitleText, { position: Vector3.create(8, 3.6, 13.8) })
TextShape.create(subtitleText, { text: 'FREE Tier Example', fontSize: 2, textColor: COLORS.white, width: 12 })

const descText = engine.addEntity()
Transform.create(descText, { position: Vector3.create(8, 2.6, 13.8) })
TextShape.create(descText, { text: 'Track visitors in your Decentraland scene\nVisitor stats, who is here and daily activity on your dashboard', fontSize: 1.4, textColor: Color4.Gray(), width: 12 })

// Buttons
const dashboardButton = engine.addEntity()
Transform.create(dashboardButton, { position: Vector3.create(6, 1.8, 13.9), scale: Vector3.create(3, 0.7, 0.1) })
MeshRenderer.setBox(dashboardButton)
MeshCollider.setBox(dashboardButton)
Material.setPbrMaterial(dashboardButton, { albedoColor: COLORS.green, emissiveColor: COLORS.greenGlow, emissiveIntensity: 1 })
const dashboardButtonText = engine.addEntity()
Transform.create(dashboardButtonText, { position: Vector3.create(6, 1.8, 13.75) })
TextShape.create(dashboardButtonText, { text: 'GET API KEY', fontSize: 1.5, textColor: COLORS.darkPanel, width: 10 })
pointerEventsSystem.onPointerDown(
  { entity: dashboardButton, opts: { button: InputAction.IA_POINTER, hoverText: 'Get your API key' } },
  () => { openExternalUrl({ url: 'https://thestatic.tv/dashboard' }) }
)

const githubButton = engine.addEntity()
Transform.create(githubButton, { position: Vector3.create(10, 1.8, 13.9), scale: Vector3.create(3, 0.7, 0.1) })
MeshRenderer.setBox(githubButton)
MeshCollider.setBox(githubButton)
Material.setPbrMaterial(githubButton, { albedoColor: COLORS.cyan, emissiveColor: COLORS.cyanGlow, emissiveIntensity: 1 })
const githubButtonText = engine.addEntity()
Transform.create(githubButtonText, { position: Vector3.create(10, 1.8, 13.75) })
TextShape.create(githubButtonText, { text: 'VIEW CODE', fontSize: 1.5, textColor: COLORS.darkPanel, width: 10 })
pointerEventsSystem.onPointerDown(
  { entity: githubButton, opts: { button: InputAction.IA_POINTER, hoverText: 'View source code' } },
  () => { openExternalUrl({ url: 'https://github.com/thestatic-tv/thestatic-dcl-free' }) }
)

// Metrics Board
const boardBack = engine.addEntity()
Transform.create(boardBack, { position: Vector3.create(8, 3, 2), scale: Vector3.create(10, 3.5, 0.15) })
MeshRenderer.setBox(boardBack)
Material.setPbrMaterial(boardBack, { albedoColor: COLORS.darkPanel })

const boardFrame = engine.addEntity()
Transform.create(boardFrame, { position: Vector3.create(8, 3, 1.9), scale: Vector3.create(10.2, 3.7, 0.05) })
MeshRenderer.setBox(boardFrame)
Material.setPbrMaterial(boardFrame, { albedoColor: COLORS.cyan, emissiveColor: COLORS.cyanGlow, emissiveIntensity: 2 })

const boardTitle = engine.addEntity()
Transform.create(boardTitle, { position: Vector3.create(8, 4.3, 2.2), rotation: Quaternion.fromEulerDegrees(0, 180, 0) })
TextShape.create(boardTitle, { text: 'SCENE METRICS', fontSize: 2.5, textColor: COLORS.cyan, width: 12 })

// The board faces into the scene (its text rotated 180), so the visitor's left is +x: STATUS reads first.
// IN SCENE vs SESSION: the session starts as soon as the scene loads, so it can be ACTIVE while you stand outside the
// parcels (nearby). thestatic.tv counts the visit only once you step inside (the first heartbeat that says in scene).
function boardText(x: number, y: number, text: string, fontSize: number, color: Color4) {
  const entity = engine.addEntity()
  Transform.create(entity, { position: Vector3.create(x, y, 2.2), rotation: Quaternion.fromEulerDegrees(0, 180, 0) })
  TextShape.create(entity, { text, fontSize, textColor: color, width: 4 })
  return entity
}

function boardOrb(x: number, y: number) {
  const entity = engine.addEntity()
  Transform.create(entity, { position: Vector3.create(x, y, 2.1), scale: Vector3.create(0.3, 0.3, 0.3) })
  MeshRenderer.setSphere(entity)
  Material.setPbrMaterial(entity, { albedoColor: COLORS.yellow, emissiveColor: COLORS.yellow, emissiveIntensity: 3 })
  return entity
}

// Session: green while active, red when not
boardText(11.5, 3.65, 'STATUS', 1.2, Color4.Gray())
const statusValue = boardText(11.5, 3.1, 'CONNECTING...', 1.8, COLORS.yellow)
const statusOrb = boardOrb(12.6, 3.1)

// Location: green in the scene's parcels, red outside
boardText(8, 3.65, 'LOCATION', 1.2, Color4.Gray())
const locationValue = boardText(8, 3.1, '--', 1.8, COLORS.yellow)
const locationOrb = boardOrb(9.1, 3.1)

// How long the session has run
boardText(4.5, 3.65, 'SESSION TIME', 1.2, Color4.Gray())
const timeValue = boardText(4.5, 3.1, '00:00', 2.2, COLORS.white)

// Your position in the scene's own coordinates (x, z; one parcel is 0 to 16), and everyone the scene can see
const positionValue = boardText(10.5, 2.4, 'POS: (--, --)', 1.4, COLORS.cyan)
const playersValue = boardText(6, 2.4, 'PLAYERS: --', 1.4, COLORS.white)

boardText(8, 1.7, 'A visit counts once you step inside. See every visit on your thestatic.tv dashboard', 1.2, Color4.Gray())

// The scene's parcels, read once (the SDK's own in-scene check, the one its session uses)
let sceneBounds: Awaited<ReturnType<typeof getSceneBounds>> = null
executeTask(async () => {
  sceneBounds = await getSceneBounds()
})

// A position inside the scene's parcels, with the SDK's half-meter margin at the edges
function inParcels(p: { x: number; z: number }): boolean {
  return getParcelRects().some(
    (r) => p.x >= r.minX - 0.5 && p.x <= r.maxX + 0.5 && p.z >= r.minZ - 0.5 && p.z <= r.maxZ + 0.5
  )
}

function setOrb(orb: ReturnType<typeof boardOrb>, on: boolean) {
  Material.setPbrMaterial(orb, {
    albedoColor: on ? COLORS.green : COLORS.red,
    emissiveColor: on ? COLORS.greenGlow : COLORS.redGlow,
    emissiveIntensity: 4
  })
}

// Update system
let sessionTime = 0
let lastUpdate = 0

engine.addSystem((dt: number) => {
  if (!staticTV) return
  if (staticTV.session?.isSessionActive()) sessionTime += dt
  lastUpdate += dt
  if (lastUpdate < 0.5) return
  lastUpdate = 0

  const isActive = staticTV.session?.isSessionActive() ?? false
  TextShape.getMutable(statusValue).text = isActive ? 'ACTIVE' : 'OFFLINE'
  TextShape.getMutable(statusValue).textColor = isActive ? COLORS.green : COLORS.red
  setOrb(statusOrb, isActive)

  const inScene = sceneBounds !== null && isPlayerInBounds(sceneBounds)
  TextShape.getMutable(locationValue).text = inScene ? 'IN SCENE' : 'OUTSIDE'
  TextShape.getMutable(locationValue).textColor = inScene ? COLORS.green : COLORS.red
  setOrb(locationOrb, inScene)

  const pos = getPlayerPosition()
  if (pos) TextShape.getMutable(positionValue).text = `POS: (${pos.x.toFixed(0)}, ${pos.z.toFixed(0)})`

  // Every player the scene can see: in its parcels, or nearby. You are counted by the same check as LOCATION.
  let playersIn = inScene ? 1 : 0
  let playersNearby = inScene ? 0 : 1
  for (const [entity, , transform] of engine.getEntitiesWith(PlayerIdentityData, Transform)) {
    if (entity === engine.PlayerEntity) continue
    if (inParcels(transform.position)) playersIn++
    else playersNearby++
  }
  TextShape.getMutable(playersValue).text = `PLAYERS: ${playersIn} IN SCENE, ${playersNearby} NEARBY`

  const mins = Math.floor(sessionTime / 60)
  const secs = Math.floor(sessionTime % 60)
  TextShape.getMutable(timeValue).text = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
})

