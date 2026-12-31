import { ACESFilmicToneMapping, HalfFloatType, Vector2, WebGLRenderer, WebGLRenderTarget, type Camera, type Scene } from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'

export const createRenderRig = (canvas: HTMLCanvasElement, scene: Scene, camera: Camera) => {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  renderer.toneMapping = ACESFilmicToneMapping
  const composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }))
  const bloom = new UnrealBloomPass(new Vector2(1, 1), 0.42, 0.55, 0.88)
  const output = new OutputPass()
  composer.addPass(new RenderPass(scene, camera))
  composer.addPass(bloom)
  composer.addPass(output)

  return {
    bloom,
    draw: (seconds: number) => composer.render(seconds),
    fit(width: number, height: number) {
      const pixelRatio = Math.min(devicePixelRatio, 1.5)
      renderer.setPixelRatio(pixelRatio)
      composer.setPixelRatio(pixelRatio)
      renderer.setSize(width, height, false)
      composer.setSize(width, height)
      return height * pixelRatio
    },
    dispose() {
      bloom.dispose()
      output.dispose()
      composer.dispose()
      renderer.dispose()
    },
  }
}
