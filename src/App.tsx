import { useState, useEffect } from 'react'
import './App.css'

// 이미지 import
import img1 from './assets/images/퇴사.jpg'
import img2 from './assets/images/퇴사1.jpg'
import img3 from './assets/images/퇴사2.png'
import img4 from './assets/images/퇴사3.jpg'
import img5 from './assets/images/퇴사4.jpg'
import img6 from './assets/images/퇴사5.jpg'
import img7 from './assets/images/퇴사6.jpg'
import img8 from './assets/images/퇴사7.jpg'
import img9 from './assets/images/퇴사8.jpg'
import img10 from './assets/images/퇴사9.jpg'

function App() {
  const targetDate = new Date('2026-02-11T18:00:00').getTime()

  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10]

  // 초기값 계산 함수
  const calculateTimeLeft = () => {
    const now = new Date().getTime()
    const difference = targetDate - now

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000)
      }
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())
  const [randomImage, setRandomImage] = useState('')

  useEffect(() => {
    // 랜덤 이미지 선택
    const randomIndex = Math.floor(Math.random() * images.length)
    setRandomImage(images[randomIndex])
    console.log('Selected image:', images[randomIndex]) // 디버깅용
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <div className="container">
      <div className="retro-border">
        <h1 className="title">이규락 퇴사 카운트다운</h1>
        <div className="subtitle">그동안 감사했습니다!</div>

        <div className="timer-container">
          <div className="time-box">
            <div className="time-value">{timeLeft.days}</div>
            <div className="time-label">일</div>
          </div>
          <div className="separator">:</div>
          <div className="time-box">
            <div className="time-value">{String(timeLeft.hours).padStart(2, '0')}</div>
            <div className="time-label">시간</div>
          </div>
          <div className="separator">:</div>
          <div className="time-box">
            <div className="time-value">{String(timeLeft.minutes).padStart(2, '0')}</div>
            <div className="time-label">분</div>
          </div>
          <div className="separator">:</div>
          <div className="time-box">
            <div className="time-value">{String(timeLeft.seconds).padStart(2, '0')}</div>
            <div className="time-label">초</div>
          </div>
        </div>

        <div className="message">
          {timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0
            ? '🎉 축하합니다! 퇴사하셨습니다! 🎉'
            : '자유까지 조금만 더!'}
        </div>

        {randomImage && (
          <div className="image-container">
            <img
              src={randomImage}
              alt="퇴사 기념"
              className="random-image"
              onError={(e) => {
                console.error('Image failed to load:', randomImage)
                e.currentTarget.style.display = 'none'
              }}
              onLoad={() => {
                console.log('Image loaded successfully:', randomImage)
              }}
            />
          </div>
        )}

        <div className="contact-card">
          <h3 className="contact-title">📞 연락처</h3>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <a href="mailto:dev@devgyurak.com" className="contact-link">
                dev@devgyurak.com
              </a>
            </div>
            <div className="contact-item">
              <span className="contact-icon">☎️</span>
              <a href="tel:010-5710-2794" className="contact-link">
                010-5710-2794
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
