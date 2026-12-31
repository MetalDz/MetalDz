import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export interface Layer {
  tag: string
  title: string
  sub: string
  role: string
  desc: string
  tech: string[]
  output: string
}

interface ArchitectureSceneProps {
  layers: Layer[]
  selectedLayer: number
  onSelectLayer: (index: number) => void
  reduced: boolean
}

export function ArchitectureScene({ layers, selectedLayer, onSelectLayer, reduced }: ArchitectureSceneProps) {
  const holderRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef(selectedLayer)
  const onSelectRef = useRef(onSelectLayer)
  const reducedRef = useRef(reduced)

  useEffect(() => {
    selectedRef.current = selectedLayer
  }, [selectedLayer])

  useEffect(() => {
    onSelectRef.current = onSelectLayer
  }, [onSelectLayer])

  useEffect(() => {
    reducedRef.current = reduced
  }, [reduced])

  useEffect(() => {
    const holder = holderRef.current
    if (!holder) return

    let renderer: THREE.WebGLRenderer
    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let world: THREE.Group
    let slabs: THREE.Mesh[] = []
    let tops: THREE.Mesh[] = []
    let labels: THREE.Sprite[] = []
    let emblems: THREE.Group[] = []
    let edges: THREE.LineSegments[] = []
    let pulses: THREE.Mesh[] = []
    let glow: number[] = []
    let goldLight: THREE.PointLight
    let rafId = 0
    let disposed = false

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xc9a44c, metalness: 1, roughness: 0.28 })
    const goldLite = new THREE.MeshStandardMaterial({
      color: 0xe6c87a,
      metalness: 1,
      roughness: 0.22,
      emissive: 0xc9a44c,
      emissiveIntensity: 0.35,
    })
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 1, roughness: 0.35 })

    function labelSprite(layer: Layer, idx: number) {
      const c = document.createElement('canvas')
      c.width = 800
      c.height = 200
      const g = c.getContext('2d')!
      const r = 34
      const w = 800
      const h = 200
      g.beginPath()
      g.moveTo(r, 4)
      g.lineTo(w - r, 4)
      g.quadraticCurveTo(w - 4, 4, w - 4, r)
      g.lineTo(w - 4, h - r)
      g.quadraticCurveTo(w - 4, h - 4, w - r, h - 4)
      g.lineTo(r, h - 4)
      g.quadraticCurveTo(4, h - 4, 4, h - r)
      g.lineTo(4, r)
      g.quadraticCurveTo(4, 4, r, 4)
      g.closePath()
      g.fillStyle = 'rgba(13,14,16,.9)'
      g.fill()
      g.strokeStyle = 'rgba(201,164,76,.75)'
      g.lineWidth = 3
      g.stroke()
      g.fillStyle = '#c9a44c'
      g.fillRect(38, 44, 10, 112)
      g.fillStyle = 'rgba(201,164,76,.55)'
      g.font = '800 44px ui-monospace, Menlo, Consolas, monospace'
      g.textAlign = 'right'
      g.fillText('0' + (idx + 1), 756, 72)
      g.textAlign = 'left'
      g.fillStyle = '#f2efe7'
      g.font = '800 56px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'
      g.textBaseline = 'alphabetic'
      g.fillText(layer.title, 72, 96)
      g.fillStyle = '#cbbd93'
      let subSize = 35
      g.font = '500 ' + subSize + 'px ui-monospace, Menlo, Consolas, monospace'
      while (g.measureText(layer.sub).width > 688 && subSize > 24) {
        subSize -= 1
        g.font = '500 ' + subSize + 'px ui-monospace, Menlo, Consolas, monospace'
      }
      g.fillText(layer.sub, 74, 152)
      const tex = new THREE.CanvasTexture(c)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 4
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }),
      )
      sp.renderOrder = 10
      sp.scale.set(2.95, 0.7375, 1)
      return sp
    }

    function emblem(i: number) {
      const grp = new THREE.Group()
      if (i === 0) {
        ;([
          [-0.17, steelMat],
          [0.17, goldMat],
        ] as [number, THREE.MeshStandardMaterial][]).forEach((cfg) => {
          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.36, 28), cfg[1])
          cyl.position.x = cfg[0]
          grp.add(cyl)
          ;[-0.12, 0, 0.12].forEach((y) => {
            const rimT = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.014, 8, 36), goldLite)
            rimT.rotation.x = Math.PI / 2
            rimT.position.set(cfg[0], y, 0)
            grp.add(rimT)
          })
        })
      } else if (i === 1) {
        const a = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.045, 14, 44), goldMat)
        a.position.x = -0.13
        grp.add(a)
        const b = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.045, 14, 44), steelMat)
        b.position.x = 0.13
        b.rotation.y = Math.PI / 2.6
        grp.add(b)
        grp.userData.spin = true
      } else if (i === 2) {
        const hub = new THREE.Mesh(new THREE.SphereGeometry(0.115, 22, 22), goldLite)
        grp.add(hub)
        const sat = new THREE.Group()
        grp.add(sat)
        for (let s = 0; s < 3; s++) {
          const ang = (s / 3) * Math.PI * 2
          const node = new THREE.Mesh(new THREE.SphereGeometry(0.068, 18, 18), steelMat)
          node.position.set(Math.cos(ang) * 0.3, Math.sin(ang) * 0.3, 0)
          sat.add(node)
          const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), node.position.clone()])
          sat.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0xc9a44c, transparent: true, opacity: 0.65 })))
        }
        grp.userData.orbit = sat
      } else if (i === 3) {
        const core = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.21),
          new THREE.MeshStandardMaterial({
            color: 0xe6c87a,
            metalness: 0.7,
            roughness: 0.2,
            emissive: 0xc9a44c,
            emissiveIntensity: 0.85,
            flatShading: true,
          }),
        )
        grp.add(core)
        const orbit = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.016, 10, 60), goldMat)
        orbit.rotation.x = Math.PI / 2.7
        grp.add(orbit)
        const moon = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), steelMat)
        moon.position.set(0.33, 0, 0)
        orbit.add(moon)
        grp.userData.core = core
        grp.userData.orbitRing = orbit
      } else {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.4, 0.045), steelMat)
        win.position.set(-0.1, 0.03, -0.09)
        grp.add(win)
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.09, 0.05), goldMat)
        bar.position.set(-0.1, 0.185, -0.09)
        grp.add(bar)
        const phone = new THREE.Mesh(
          new THREE.BoxGeometry(0.27, 0.5, 0.055),
          new THREE.MeshStandardMaterial({ color: 0x1d1f24, metalness: 0.6, roughness: 0.35 }),
        )
        phone.position.set(0.22, -0.02, 0.08)
        grp.add(phone)
        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.21, 0.4),
          new THREE.MeshStandardMaterial({ color: 0x2a2110, emissive: 0xc9a44c, emissiveIntensity: 0.5, roughness: 0.4 }),
        )
        screen.position.set(0.22, -0.02, 0.11)
        grp.add(screen)
      }
      return grp
    }

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.12
      holder.appendChild(renderer.domElement)
      holder.parentElement?.classList.add('live')

      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60)
      camera.position.set(0, 0.55, 9.1)
      camera.lookAt(0, 0, 0)

      try {
        const pmrem = new THREE.PMREMGenerator(renderer)
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
      } catch (e) {
        /* ignore */
      }

      scene.add(new THREE.AmbientLight(0xfff2d8, 0.4))
      const key = new THREE.DirectionalLight(0xffffff, 2.1)
      key.position.set(4, 6, 6)
      scene.add(key)
      goldLight = new THREE.PointLight(0xc9a44c, 55, 30)
      goldLight.position.set(-4, -1, 4)
      scene.add(goldLight)
      const rim = new THREE.PointLight(0xdfe8ff, 22, 30)
      rim.position.set(5, 3, -4)
      scene.add(rim)

      world = new THREE.Group()
      scene.add(world)

      // soft shadow pool
      ;(() => {
        const c = document.createElement('canvas')
        c.width = c.height = 256
        const g = c.getContext('2d')!
        const grad = g.createRadialGradient(128, 128, 8, 128, 128, 128)
        grad.addColorStop(0, 'rgba(0,0,0,.62)')
        grad.addColorStop(0.65, 'rgba(0,0,0,.3)')
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        g.fillStyle = grad
        g.fillRect(0, 0, 256, 256)
        const pool = new THREE.Mesh(
          new THREE.PlaneGeometry(6.4, 3.6),
          new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }),
        )
        pool.rotation.x = -Math.PI / 2
        pool.position.y = -2.82
        world.add(pool)
      })()

      const SLAB_W = 3.9
      const SLAB_D = 2.3
      const SLAB_H = 0.38
      const STEP = 1.06
      const BASE_Y = -2.12
      const slabGeo = new THREE.BoxGeometry(SLAB_W, SLAB_H, SLAB_D)
      const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(SLAB_W + 0.015, SLAB_H + 0.015, SLAB_D + 0.015))

      layers.forEach((layer, i) => {
        const y = BASE_Y + i * STEP
        const mat = new THREE.MeshStandardMaterial({
          color: 0x17181d,
          metalness: 0.55,
          roughness: 0.38,
          emissive: 0xc9a44c,
          emissiveIntensity: 0,
          transparent: true,
        })
        const slab = new THREE.Mesh(slabGeo, mat)
        slab.position.y = y
        slab.userData.layer = i
        world.add(slab)
        slabs.push(slab)

        const top = new THREE.Mesh(
          new THREE.PlaneGeometry(SLAB_W - 0.24, SLAB_D - 0.24),
          new THREE.MeshStandardMaterial({ color: 0x1f2127, metalness: 0.4, roughness: 0.5, transparent: true }),
        )
        top.rotation.x = -Math.PI / 2
        top.position.y = y + SLAB_H / 2 + 0.002
        world.add(top)
        tops.push(top)

        const edge = new THREE.LineSegments(
          edgeGeo,
          new THREE.LineBasicMaterial({ color: 0xc9a44c, transparent: true, opacity: 0.3 }),
        )
        edge.position.y = y
        world.add(edge)
        edges.push(edge)

        const label = labelSprite(layer, i)
        label.position.set(-0.44, y, SLAB_D / 2 + 0.24)
        world.add(label)
        labels.push(label)

        const emb = emblem(i)
        emb.position.set(1.32, y + SLAB_H / 2 + 0.26, 0.5)
        emb.traverse((o) => {
          o.userData.layer = i
        })
        world.add(emb)
        emblems.push(emb)
      })

      // data bus corner channels
      const columns = [
        [-1.74, -0.94],
        [1.74, -0.94],
        [-1.74, 0.94],
        [1.74, 0.94],
      ]
      columns.forEach((col) => {
        const ch = new THREE.Mesh(
          new THREE.CylinderGeometry(0.016, 0.016, STEP * 4, 8),
          new THREE.MeshBasicMaterial({ color: 0xc9a44c, transparent: true, opacity: 0.3 }),
        )
        ch.position.set(col[0], 0, col[1])
        world.add(ch)
      })
      const pulseGeo = new THREE.SphereGeometry(0.06, 16, 16)
      const pulseMat = new THREE.MeshStandardMaterial({
        color: 0xffe9b0,
        emissive: 0xc9a44c,
        emissiveIntensity: 1.6,
        roughness: 0.3,
      })
      for (let p = 0; p < 12; p++) {
        const pulse = new THREE.Mesh(pulseGeo, pulseMat)
        const col = columns[p % 4]
        pulse.userData = { x: col[0], z: col[1], off: p / 12, speed: 0.16 + (p % 3) * 0.03 }
        world.add(pulse)
        pulses.push(pulse)
      }

      glow = layers.map(() => 0)

      function applyGlow(dt: number) {
        for (let i = 0; i < layers.length; i++) {
          const target = i === selectedRef.current ? 1 : 0
          glow[i] += (target - glow[i]) * Math.min(1, dt * 6)
          const g = glow[i]
          const y = BASE_Y + i * STEP + g * 0.3
          ;(slabs[i].material as THREE.MeshStandardMaterial).emissiveIntensity = g * 0.22
          ;(slabs[i].material as THREE.MeshStandardMaterial).opacity = 0.52 + g * 0.48
          ;(tops[i].material as THREE.MeshStandardMaterial).opacity = 0.45 + g * 0.55
          const s = 1 + g * 0.05
          slabs[i].scale.set(s, 1, s)
          slabs[i].position.y = y
          tops[i].position.y = y + SLAB_H / 2 + 0.002
          tops[i].scale.set(s, s, 1)
          ;(edges[i].material as THREE.MeshStandardMaterial).opacity = 0.16 + g * 0.84
          edges[i].scale.set(s, 1, s)
          edges[i].position.y = y
          labels[i].position.y = y
          ;(labels[i].material as THREE.SpriteMaterial).opacity = 0.55 + g * 0.45
          labels[i].scale.set(2.95 * (1 + g * 0.06), 0.7375 * (1 + g * 0.06), 1)
          emblems[i].scale.setScalar(0.8 + g * 0.24)
        }
      }

      // picking
      const ray = new THREE.Raycaster()
      const ndc = new THREE.Vector2()
      const pickTargets: THREE.Object3D[] = slabs.slice()
      emblems.forEach((e) => {
        e.traverse((o) => {
          if ((o as THREE.Mesh).isMesh) pickTargets.push(o)
        })
      })
      function pick(ev: PointerEvent, hardPause: boolean) {
        const rect = renderer.domElement.getBoundingClientRect()
        ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1
        ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1
        ray.setFromCamera(ndc, camera)
        const hits = ray.intersectObjects(pickTargets, false)
        if (hits.length && hits[0].object.userData.layer !== undefined) {
          onSelectRef.current(hits[0].object.userData.layer)
        }
      }
      renderer.domElement.addEventListener('pointerdown', (ev) => pick(ev, true))

      // layout + parallax
      let mx = 0
      let my = 0
      let tx = 0
      let ty = 0
      let visible = true
      let baseY = 0
      function resize() {
        const w = holder!.clientWidth
        const h = holder!.clientHeight
        renderer.setSize(w, h)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        world.position.x = 0
        baseY = 0.12
        world.scale.setScalar(Math.min(0.98, Math.max(0.72, 1.32 * (w / h))))
        world.position.y = baseY
        if (reducedRef.current) drawStatic()
      }
      const heroEl = holder!.closest('.hero') as HTMLElement | null
      if (heroEl) {
        heroEl.addEventListener('pointermove', (e: PointerEvent) => {
          tx = (e.clientX / window.innerWidth - 0.5) * 2
          ty = (e.clientY / window.innerHeight - 0.5) * 2
        })
      }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((es) => {
          visible = es[0].isIntersecting
        }).observe(holder)
      }

      function placePulses(t: number) {
        pulses.forEach((pulse) => {
          const u = pulse.userData as { x: number; z: number; off: number; speed: number }
          const f = (u.off + t * u.speed) % 1
          pulse.position.set(u.x, -2.34 + f * 4.68, u.z)
          const fade = Math.sin(f * Math.PI)
          pulse.scale.setScalar(0.55 + fade * 0.65)
        })
      }
      function pose(t: number) {
        world.rotation.y = -0.38 + mx * 0.2
        world.rotation.x = 0.14 + my * 0.09
        world.position.y = baseY + Math.sin(t * 0.8) * 0.05
        emblems.forEach((emb, i) => {
          emb.position.y = BASE_Y + i * STEP + glow[i] * 0.3 + SLAB_H / 2 + 0.26 + Math.sin(t * 1.3 + i * 1.1) * 0.03
          if (emb.userData.spin) emb.rotation.y = Math.sin(t * 0.7) * 0.5
          if (emb.userData.orbit) emb.userData.orbit.rotation.z = t * 0.9
          if (emb.userData.core) {
            emb.userData.core.rotation.y = t * 1.1
            emb.userData.orbitRing.rotation.z = t * 0.8
          }
        })
        placePulses(t)
      }
      function drawStatic() {
        mx = 0
        my = 0
        glow = layers.map((_, i) => (i === selectedRef.current ? 1 : 0))
        applyGlow(1)
        pose(2.4)
        renderer.render(scene, camera)
      }

      resize()
      window.addEventListener('resize', resize)

      if (reducedRef.current) {
        drawStatic()
        return () => {
          disposed = true
          window.removeEventListener('resize', resize)
          renderer.dispose()
          holder.removeChild(renderer.domElement)
          holder.parentElement?.classList.remove('live')
        }
      }

      // auto-tour
      let lastTour = performance.now()
      const startT = performance.now()
      let lastT = startT
      function frame() {
        if (disposed) return
        rafId = requestAnimationFrame(frame)
        if (!visible) {
          lastT = performance.now()
          lastTour = lastT
          return
        }
        const now = performance.now()
        const dt = Math.min(0.05, (now - lastT) / 1000)
        lastT = now
        const t = (now - startT) / 1000
        mx += (tx - mx) * 0.045
        my += (ty - my) * 0.045
        applyGlow(dt)
        pose(t)
        goldLight.position.x = -4 + Math.sin(t * 0.6) * 1.4
        renderer.render(scene, camera)
      }
      frame()

      return () => {
        disposed = true
        cancelAnimationFrame(rafId)
        window.removeEventListener('resize', resize)
        renderer.dispose()
        holder.removeChild(renderer.domElement)
        holder.parentElement?.classList.remove('live')
      }
    } catch (err) {
      holder.style.background = 'radial-gradient(420px 420px at 74% 46%, rgba(201,164,76,.3), transparent 65%)'
      return
    }
  }, [layers])

  return <div id="scene" ref={holderRef} role="img" aria-label="Exploded 3D architecture stack of five separated layers" />
}
