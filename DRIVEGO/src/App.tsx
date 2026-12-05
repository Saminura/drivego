import { useState } from 'react'
import './App.css'

const cars = [
  {
    name: 'Toyota Camry',
    price: 4500,
    category: 'Бизнес',
    year: 2023,
    transmission: 'Автомат',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=900',
    description: 'Комфортный и надёжный седан для города и дальних поездок.',
  },
  {
    name: 'Mercedes-Benz E-Class',
    price: 8000,
    category: 'Премиум',
    year: 2022,
    transmission: 'Автомат',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900',
    description: 'Элегантный автомобиль премиум-класса с высоким уровнем комфорта.',
  },
  {
    name: 'Hyundai Tucson',
    price: 5000,
    category: 'Кроссовер',
    year: 2023,
    transmission: 'Автомат',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900',
    description: 'Практичный кроссовер для городских дорог и путешествий.',
  },
  {
    name: 'BMW 5 Series',
    price: 9000,
    category: 'Премиум',
    year: 2023,
    transmission: 'Автомат',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900',
    description: 'Динамичный бизнес-седан с современными технологиями.',
  },
]

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Все')
  const [maxPrice, setMaxPrice] = useState(12000)
  const [selectedCar, setSelectedCar] = useState<(typeof cars)[number] | null>(null)

  const filteredCars = cars.filter((car) => {
    return (
      car.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'Все' || car.category === category) &&
      car.price <= maxPrice
    )
  })

  return (
    <div className="app">
      <header className="header">
        <div className="logo" onClick={() => setSelectedCar(null)}>
          DRIVE<span>GO</span>
        </div>
        <nav>
          <a href="#home" onClick={() => setSelectedCar(null)}>Главная</a>
          <a href="#cars" onClick={() => setSelectedCar(null)}>Автомобили</a>
        </nav>
      </header>

      {selectedCar ? (
        <section className="car-detail">
          <button className="back-button" onClick={() => setSelectedCar(null)}>
            ← Назад к автомобилям
          </button>

          <img src={selectedCar.image} alt={selectedCar.name} />

          <div className="detail-info">
            <span className="car-category">{selectedCar.category}</span>
            <h1>{selectedCar.name}</h1>
            <p>{selectedCar.description}</p>

            <div className="specifications">
              <div><strong>{selectedCar.year}</strong><span>Год выпуска</span></div>
              <div><strong>{selectedCar.transmission}</strong><span>Коробка передач</span></div>
              <div><strong>{selectedCar.seats}</strong><span>Количество мест</span></div>
            </div>

            <h2>{selectedCar.price.toLocaleString('ru-RU')} сом / сутки</h2>

            <button
              className="main-button"
              onClick={() => alert('Следующим шагом подключим бронирование!')}
            >
              Забронировать автомобиль
            </button>
          </div>
        </section>
      ) : (
        <>
          <main id="home" className="hero">
            <div className="hero-content">

              <div className="hero-label">
                <span className="hero-dot"></span>
                АРЕНДА АВТОМОБИЛЕЙ В БИШКЕКЕ
              </div>

              <h1>
                ТВОЯ ДОРОГА.
                <span>ТВОИ ПРАВИЛА.</span>
              </h1>

              <p className="description">
                Выбирай автомобиль для своих путешествий.
                Комфорт и свобода в каждой поездке.
              </p>

              <a href="#cars" className="main-button">
                Выбрать автомобиль <span>↗</span>
              </a>

            </div>
          </main>

          <section id="cars" className="catalog">
            <div className="catalog-heading">
              <p className="subtitle">НАШ АВТОПАРК</p>
              <h2>Выбери свой автомобиль</h2>
              <p>Найди идеальную машину для своей поездки.</p>
            </div>

            <div className="filters">
              <input
                type="text"
                placeholder="Поиск автомобиля..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Все</option>
                <option>Бизнес</option>
                <option>Премиум</option>
                <option>Кроссовер</option>
              </select>

              <div className="price-filter">
                <label>Максимальная цена: {maxPrice.toLocaleString('ru-RU')} сом</label>
                <input
                  type="range"
                  min="3000"
                  max="12000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>
            </div>

            <p className="results-count">Найдено автомобилей: {filteredCars.length}</p>

            <div className="car-grid">
              {filteredCars.map((car) => (
                <article className="car-card" key={car.name}>
                  <img src={car.image} alt={car.name} />
                  <div className="car-info">
                    <span className="car-category">{car.category}</span>
                    <h3>{car.name}</h3>
                    <p className="car-details">{car.year} · {car.transmission}</p>
                    <div className="car-footer">
                      <strong>{car.price.toLocaleString('ru-RU')} сом / сутки</strong>
                      <button className="book-button" onClick={() => setSelectedCar(car)}>
                        Подробнее
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredCars.length === 0 && (
              <p className="empty-message">Автомобили не найдены.</p>
            )}
          </section>
        </>
      )}

      <footer id="contacts" className="footer">
        <div className="logo">DRIVE<span>GO</span></div>
        <p>Твоя дорога. Твои правила.</p>
        <p>© 2026 DRIVEGO. Все права защищены.</p>
      </footer>
    </div>
  )
}

export default App
