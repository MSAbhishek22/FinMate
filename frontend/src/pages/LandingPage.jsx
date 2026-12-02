import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  Smartphone, 
  Brain, 
  Shield, 
  ArrowRight,
  DollarSign,
  BarChart3,
  Lightbulb,
  BookOpen
} from 'lucide-react'
import WinnerPass from '../components/WinnerPass'

const LandingPage = () => {
  useEffect(() => {
    let raf = 0
    let renderer = null
    let disposed = false
    const boot = () => {
      const canvas = document.getElementById('hero3d')
      const THREE = window.THREE
      if (!canvas || !THREE || disposed) return false
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      } catch (e) {
        return true
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
      camera.position.set(0, 4.6, 8.6)
      camera.lookAt(0, 1.0, 0)
      scene.add(new THREE.AmbientLight(0xffffff, 0.7))
      const key = new THREE.DirectionalLight(0xffe0b3, 1.3)
      key.position.set(4, 8, 5)
      scene.add(key)
      const world = new THREE.Group()
      scene.add(world)
      const mat = (c, r = 0.6, e = 0x000000, ei = 0) =>
        new THREE.MeshStandardMaterial({ color: c, roughness: r, emissive: e, emissiveIntensity: ei })
      const box = (w, h, d, m, x, y, z) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
        mesh.position.set(x, y, z)
        world.add(mesh)
        return mesh
      }
      // Ground.
      const ground = new THREE.Mesh(
        new THREE.CylinderGeometry(3.6, 3.8, 0.25, 48),
        mat(0x14532d, 0.9)
      )
      ground.position.y = -0.13
      world.add(ground)
      // Money tree: trunk + foliage.
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 2.2, 12), mat(0x92400e, 0.8))
      trunk.position.set(-1.2, 1.1, -0.4)
      world.add(trunk)
      const leaves = []
      const leafDefs = [[-1.2, 2.6, -0.4, 1.05], [-1.9, 2.1, -0.4, 0.75], [-0.5, 2.1, -0.4, 0.75]]
      leafDefs.forEach(([x, y, z, r]) => {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 16), mat(0x16a34a, 0.6, 0x14532d, 0.4))
        leaf.position.set(x, y, z)
        world.add(leaf)
        leaves.push(leaf)
      })
      // Coin columns: stacked gold coins.
      const coins = []
      const colDefs = [[1.4, 3], [2.2, 5], [0.7, 2]]
      colDefs.forEach(([x, n]) => {
        for (let i = 0; i < n; i++) {
          const coin = new THREE.Mesh(
            new THREE.CylinderGeometry(0.34, 0.34, 0.12, 24),
            mat(0xffd34d, 0.25, 0x92600a, 0.3)
          )
          coin.position.set(x, 0.06 + i * 0.13, 0.7)
          world.add(coin)
          coins.push(coin)
        }
      })
      // Rising savings arc: gold dots climbing away from the tree.
      const arcDots = []
      for (let i = 0; i < 12; i++) {
        const u = i / 11
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.09 + u * 0.05, 12, 10),
          new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
        )
        dot.position.set(-1.2 + u * 4.6, 0.6 + u * u * 2.6, -0.4 - u * 1.2)
        world.add(dot)
        arcDots.push(dot)
      }
      let rotY = 0
      let targetRotY = 0
      let dragging = false
      let lastX = 0
      const onDown = (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId) }
      const onMove = (e) => {
        if (!dragging) return
        targetRotY += (e.clientX - lastX) * 0.008
        lastX = e.clientX
      }
      const onUp = () => { dragging = false }
      canvas.addEventListener('pointerdown', onDown)
      canvas.addEventListener('pointermove', onMove)
      canvas.addEventListener('pointerup', onUp)
      canvas.addEventListener('pointercancel', onUp)
      const resize = () => {
        const w = canvas.clientWidth || 800
        const h = canvas.clientHeight || 340
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
      }
      window.addEventListener('resize', resize)
      resize()
      let visible = true
      const io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting }, { threshold: 0.02 })
      io.observe(canvas)
      const clock = new THREE.Clock()
      const frame = () => {
        raf = 0
        const t = clock.getElapsedTime()
        if (!dragging) targetRotY += 0.0016
        rotY += (targetRotY - rotY) * 0.08
        world.rotation.y = rotY
        leaves.forEach((leaf, i) => {
          const s = 1 + Math.sin(t * 1.6 + i * 1.4) * 0.05
          leaf.scale.set(s, s, s)
        })
        coins.forEach((coin, i) => { coin.rotation.y = t * (0.4 + (i % 3) * 0.15) })
        arcDots.forEach((dot, i) => {
          const s = 1 + Math.sin(t * 2.4 - i * 0.5) * 0.25
          dot.scale.set(s, s, s)
        })
        renderer.render(scene, camera)
        if (!reduced && visible && !document.hidden && !disposed) raf = requestAnimationFrame(frame)
      }
      const kick = () => { if (!raf) { clock.getDelta(); raf = requestAnimationFrame(frame) } }
      const onVis = () => { if (!document.hidden) kick() }
      document.addEventListener('visibilitychange', onVis)
      if (reduced) frame()
      else kick()
      renderer._finmateCleanup = () => {
        cancelAnimationFrame(raf)
        document.removeEventListener('visibilitychange', onVis)
        window.removeEventListener('resize', resize)
        io.disconnect()
        canvas.removeEventListener('pointerdown', onDown)
        canvas.removeEventListener('pointermove', onMove)
        canvas.removeEventListener('pointerup', onUp)
        canvas.removeEventListener('pointercancel', onUp)
      }
      window.__finmate3DReady = true
      return true
    }
    // The Three.js CDN script tag in index.html loads before the app
    // bundle; retry briefly in case it still lags.
    let tries = 0
    const timer = setInterval(() => {
      if (boot() || ++tries > 50) clearInterval(timer)
    }, 100)
    return () => {
      disposed = true
      clearInterval(timer)
      cancelAnimationFrame(raf)
      if (renderer && renderer._finmateCleanup) renderer._finmateCleanup()
      if (renderer) renderer.dispose()
    }
  }, [])
  const features = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Track Expenses",
      description: "Log your spending with categories and smart notes",
      emoji: "💸"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Visual Analytics",
      description: "Beautiful charts showing your spending patterns",
      emoji: "📊"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Tips",
      description: "Get personalized saving advice powered by AI",
      emoji: "🤖"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Learn & Grow",
      description: "Micro-lessons on investing and financial literacy",
      emoji: "📚"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100/50 via-secondary-100/50 to-accent-100/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-gradient mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              FinMate 💰
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="font-semibold text-gradient">Track. Save. Grow.</span><br />
              Your money, your way.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link to="/dashboard" className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center">
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <button className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center">
                Watch Demo
              </button>
            </motion.div>
            <div className="relative mx-auto mt-12 max-w-4xl">
              <canvas id="hero3d" className="w-full rounded-3xl shadow-xl" style={{ height: 340 }} aria-label="3D money tree: a growing tree beside stacked coin columns with a rising savings arc" />
              <p className="mt-3 text-center text-sm text-gray-500">Your money, growing in 3D — the tree is your savings, the arc is where it is headed. Drag to look around.</p>
              <p className="mt-1 text-center text-sm"><a href="#features" className="font-medium text-teal-700 underline underline-offset-4">↓ See why it works</a></p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem → Solution → Outcome */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div><p className="text-xs font-bold tracking-widest text-gray-400 mb-1">THE PROBLEM</p><p className="text-gray-700">Money leaks in small spends nobody tracks.</p></div>
          <div><p className="text-xs font-bold tracking-widest text-gray-400 mb-1">THE FIX</p><p className="text-gray-700">Log it in seconds, see the pattern, get a nudge.</p></div>
          <div><p className="text-xs font-bold tracking-widest text-gray-400 mb-1">THE OUTCOME</p><p className="text-gray-700">Small savings stack into something real.</p></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose FinMate? 🚀
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built specifically for Gen-Z with modern design and powerful features
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="card text-center group hover:scale-105 transition-transform duration-300"
                variants={itemVariants}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div className="text-4xl mb-3">{feature.emoji}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works 📱
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in minutes, not hours
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Log Expenses", desc: "Quickly add your daily expenses with categories", icon: "📝" },
              { step: "2", title: "See Insights", desc: "View beautiful charts and spending patterns", icon: "📊" },
              { step: "3", title: "Get Tips", desc: "Receive AI-powered personalized advice", icon: "💡" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <span className="text-3xl">{item.icon}</span>
                </div>
                <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready to Take Control? 🎯
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of Gen-Z students and early earners who are already managing their money smarter
            </p>
            <Link to="/dashboard" className="btn-primary text-xl px-10 py-5 inline-flex items-center justify-center">
              Start Your Financial Journey <ArrowRight className="ml-2 w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      <WinnerPass />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">FinMate 💰</h3>
            <p className="text-gray-400 mb-6">
              Built with ❤️ for Gen-Z by Gen-Z
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
