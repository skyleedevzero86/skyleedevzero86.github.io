import { useEffect } from 'react'

export default function PdfModal({ pdf, onClose }) {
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
          <iframe className="pdf-modal-frame" src={`${pdf.url}#view=FitH`} title={`${pdf.title} PDF 미리보기`} />
        </div>
      </div>
    </div>
  )
}
