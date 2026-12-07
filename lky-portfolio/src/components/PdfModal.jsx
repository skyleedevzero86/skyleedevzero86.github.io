import { useEffect, useRef, useState } from 'react'

let pdfjsPromise = null

function loadPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
    ]).then(([lib, worker]) => {
      lib.GlobalWorkerOptions.workerSrc = worker.default
      return lib
    })
    pdfjsPromise.catch(() => {
      pdfjsPromise = null
    })
  }
  return pdfjsPromise
}

export default function PdfModal({ pdf, onClose }) {
  const pagesRef = useRef(null)
  const [status, setStatus] = useState('')
  const [pageCount, setPageCount] = useState(0)

  useEffect(() => {
    if (!pdf) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [pdf, onClose])

  useEffect(() => {
    const container = pagesRef.current
    if (!pdf || !container) return undefined
    let cancelled = false
    let doc = null
    container.innerHTML = ''
    setPageCount(0)
    setStatus('PDF를 불러오는 중입니다…')

    const render = async () => {
      try {
        const lib = await loadPdfJs()
        if (cancelled) return
        doc = await lib.getDocument(pdf.url).promise
        if (cancelled) return
        setPageCount(doc.numPages)
        const styles = getComputedStyle(container)
        const innerWidth =
          container.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight)
        const targetWidth = Math.min(Math.max(innerWidth, 200), 1000)
        const ratio = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3)
        for (let n = 1; n <= doc.numPages; n += 1) {
          const page = await doc.getPage(n)
          if (cancelled) return
          const base = page.getViewport({ scale: 1 })
          const viewport = page.getViewport({ scale: (targetWidth / base.width) * ratio })
          const canvas = document.createElement('canvas')
          canvas.className = 'pdf-modal-page'
          canvas.width = Math.floor(viewport.width)
          canvas.height = Math.floor(viewport.height)
          canvas.setAttribute('role', 'img')
          canvas.setAttribute('aria-label', `${n}페이지`)
          const label = document.createElement('span')
          label.className = 'pdf-modal-page-label'
          label.textContent = `${n} / ${doc.numPages}`
          container.appendChild(canvas)
          container.appendChild(label)
          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
          if (cancelled) return
          if (n === 1) setStatus('')
        }
      } catch {
        if (cancelled) return
        container.innerHTML = ''
        setStatus('미리보기를 불러오지 못했습니다. 새 탭 버튼으로 열어 주세요.')
      }
    }

    render()

    return () => {
      cancelled = true
      if (doc) doc.destroy()
      container.innerHTML = ''
    }
  }, [pdf])

  if (!pdf) return null

  return (
    <div className="pdf-modal open" onClick={onClose} role="presentation">
      <div
        className="pdf-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdf-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pdf-modal-header">
          <h3 className="pdf-modal-title">
            <i className="fas fa-file-pdf" />
            <span id="pdf-modal-title">{pdf.title}</span>
          </h3>
          <span className="pdf-modal-count">{pageCount ? `총 ${pageCount}페이지` : ''}</span>
          <div className="pdf-modal-actions">
            <a className="pdf-modal-action" href={pdf.url} target="_blank" rel="noreferrer" aria-label="새 탭에서 열기">
              <i className="fas fa-up-right-from-square" />
              <span className="pdf-modal-action-label">새 탭</span>
            </a>
            <a className="pdf-modal-action" href={pdf.url} download aria-label="다운로드">
              <i className="fas fa-download" />
              <span className="pdf-modal-action-label">다운로드</span>
            </a>
            <button type="button" className="pdf-modal-action pdf-modal-close" aria-label="닫기" onClick={onClose}>
              <i className="fas fa-xmark" />
            </button>
          </div>
        </div>
        <div className="pdf-modal-body">
          <div className="pdf-modal-status" role="status">
            {status}
          </div>
          <div className="pdf-modal-pages" ref={pagesRef} />
        </div>
      </div>
    </div>
  )
}
