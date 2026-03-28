import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { Sun, Moon, TrendingUp, Users, DollarSign, Activity, Menu, X } from 'lucide-react'

const data = [
  { name: 'Янв', value: 400 },
  { name: 'Фев', value: 300 },
  { name: 'Мар', value: 600 },
  { name: 'Апр', value: 800 },
  { name: 'Май', value: 500 },
  { name: 'Июн', value: 700 },
]

const pieData = [
  { name: 'Десктоп', value: 400, color: '#8884d8' },
  { name: 'Мобильный', value: 300, color: '#82ca9d' },
  { name: 'Планшет', value: 200, color: '#ffc658' },
]

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
      {/* Боковая панель */}
      <motion.div
        initial={{ x: -250 }}
        animate={{ x: sidebarOpen ? 0 : -250 }}
        className={`fixed left-0 top-0 h-full w-64 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg z-50`}
      >
        <div className="p-4">
          <h2 className="text-2xl font-bold mb-8">Дашборд</h2>
          <nav className="space-y-4">
            <a href="#" className="block py-2 px-4 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Обзор</a>
            <a href="#" className="block py-2 px-4 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Аналитика</a>
            <a href="#" className="block py-2 px-4 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Отчёты</a>
          </nav>
        </div>
      </motion.div>

      {/* Основной контент */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
        {/* Заголовок */}
        <header className={`p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md flex justify-between items-center`}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <h1 className="text-2xl font-bold">Дашборд Ильнара</h1>
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </header>

        {/* Контент */}
        <main className="p-6">
          {/* Карточки статистики */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <div className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center">
                <DollarSign className="text-green-500 mr-4" size={32} />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Доход</p>
                  <p className="text-2xl font-bold">$45,231</p>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center">
                <Users className="text-blue-500 mr-4" size={32} />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Пользователи</p>
                  <p className="text-2xl font-bold">2,350</p>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center">
                <TrendingUp className="text-purple-500 mr-4" size={32} />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Рост</p>
                  <p className="text-2xl font-bold">+12.5%</p>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center">
                <Activity className="text-red-500 mr-4" size={32} />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Активность</p>
                  <p className="text-2xl font-bold">89%</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Графики */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
            >
              <h3 className="text-xl font-bold mb-4">Месячный доход</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
            >
              <h3 className="text-xl font-bold mb-4">Источники трафика</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className={`p-6 rounded-lg shadow-md mt-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
          >
            <h3 className="text-xl font-bold mb-4">Производительность со временем</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export default App