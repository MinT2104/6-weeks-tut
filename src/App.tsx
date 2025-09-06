import { useState, useEffect } from 'react'
import './App.css'
import { weekLessons } from './schedule'
import markdownit from 'markdown-it'
import Prism from 'prismjs'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-sql'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-yaml'
import 'prismjs/components/prism-markdown'
import 'prismjs/themes/prism-tomorrow.css'

const md = markdownit({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true
})

interface Lesson {
  title: string
  summary: string
  md: string
}

interface Week {
  title: string
  items: Lesson[]
}

function App() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [lessonContent, setLessonContent] = useState<string>('')
  const [schedule, setSchedule] = useState<Week[]>([])

  useEffect(() => {
    setSchedule(weekLessons)
  }, [])

  const loadLessonContent = async (lesson: Lesson) => {
    try {
      const response = await fetch(lesson.md)
      const content = await response.text()
      setLessonContent(content)
      setSelectedLesson(lesson)
    } catch (error) {
      console.error('Error loading lesson:', error)
      setLessonContent('# Error Loading Content\nUnable to load lesson content.')
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (err) {
      console.error('Failed to copy text: ', err)
      // Fallback method for older browsers
      try {
        const textArea = document.createElement('textarea')
        textArea.value = text
        textArea.style.position = 'fixed'
        textArea.style.left = '-999999px'
        textArea.style.top = '-999999px'
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
      } catch (fallbackErr) {
        console.error('Fallback copy method failed: ', fallbackErr)
      }
    }
  }

  const handleCopyClick = (event: Event) => {
    const button = event.target as HTMLButtonElement
    const preElement = button.parentElement
    const codeElement = preElement?.querySelector('code')
    
    if (codeElement) {
      const text = codeElement.textContent || ''
      copyToClipboard(text)
      
      // Add copied class temporarily
      button.classList.add('copied')
      setTimeout(() => {
        button.classList.remove('copied')
      }, 2000)
    } else {
      // Fallback: try to get text directly from pre element
      const preText = preElement?.textContent || ''
      copyToClipboard(preText)
      
      button.classList.add('copied')
      setTimeout(() => {
        button.classList.remove('copied')
      }, 2000)
    }
  }

  // Add copy buttons and syntax highlighting to code blocks after content is rendered
  useEffect(() => {
    const addCopyButtonsAndHighlight = () => {
      const preElements = document.querySelectorAll('.content-body pre')
      console.log(`Found ${preElements.length} code blocks`)
      
      preElements.forEach((pre, index) => {
        // Add syntax highlighting
        Prism.highlightAllUnder(pre)
        
        // Check if copy button already exists
        if (pre.querySelector('.copy-button')) {
          console.log(`Code block ${index + 1} already has copy button`)
          return
        }
        
        const button = document.createElement('button')
        button.className = 'copy-button'
        button.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
          <span class="copy-text">Copy</span>
        `
        
        button.addEventListener('click', handleCopyClick)
        pre.appendChild(button)
        console.log(`Added copy button to code block ${index + 1}`)
      })
    }

    // Add copy buttons and syntax highlighting after content is rendered with multiple attempts
    if (lessonContent) {
      // Immediate attempt
      addCopyButtonsAndHighlight()
      
      // Additional attempts with delays to catch dynamically rendered content
      setTimeout(addCopyButtonsAndHighlight, 100)
      setTimeout(addCopyButtonsAndHighlight, 300)
      setTimeout(addCopyButtonsAndHighlight, 500)
      
      // Use MutationObserver to catch any additional pre elements that might be added
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList') {
            mutation.addedNodes.forEach((node) => {
              if (node.nodeType === Node.ELEMENT_NODE) {
                const element = node as Element
                if (element.tagName === 'PRE' || element.querySelector('pre')) {
                  addCopyButtonsAndHighlight()
                }
              }
            })
          }
        })
      })
      
      const contentBody = document.querySelector('.content-body')
      if (contentBody) {
        observer.observe(contentBody, {
          childList: true,
          subtree: true
        })
        
        // Cleanup observer after 2 seconds
        setTimeout(() => {
          observer.disconnect()
        }, 2000)
      }
    }
  }, [lessonContent])

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h1 className="app-title">Python + SQL Bootcamp</h1>
          <p className="app-subtitle">6 weeks of learning</p>
        </div>
        
        <div className="lesson-list">
          {schedule.map((week, weekIndex) => (
            <div key={weekIndex} className="week-section">
              <h3 className="week-title">{week.title}</h3>
              <div className="lesson-items">
                {week.items.map((lesson, lessonIndex) => (
                  <div
                    key={lessonIndex}
                    className={`lesson-item ${selectedLesson?.title === lesson.title ? 'active' : ''}`}
                    onClick={() => loadLessonContent(lesson)}
                  >
                    <div className="lesson-number">{weekIndex * 3 + lessonIndex + 1}</div>
                    <div className="lesson-info">
                      <h4 className="lesson-name">{lesson.title}</h4>
                      <p className="lesson-summary">{lesson.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {selectedLesson ? (
          <div className="lesson-content">
            <div className="lesson-header">
              <h1 className="content-title">{selectedLesson.title}</h1>
              <p className="content-summary">{selectedLesson.summary}</p>
            </div>
            <div 
              className="content-body"
              dangerouslySetInnerHTML={{ __html: md.render(lessonContent) }}
            />
          </div>
        ) : (
          <div className="welcome-screen">
            <div className="welcome-content">
              <h1 className="welcome-title">Welcome to Python + SQL Bootcamp</h1>
              <p className="welcome-description">
                Select a lesson from the sidebar on the left to start learning
              </p>
              <div className="welcome-stats">
                <div className="stat-item">
                  <span className="stat-number">6</span>
                  <span className="stat-label">Tuần học</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">18</span>
                  <span className="stat-label">Buổi học</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">2</span>
                  <span className="stat-label">Kỹ năng chính</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
