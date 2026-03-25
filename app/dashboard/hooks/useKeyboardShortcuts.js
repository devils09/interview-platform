"use client"
import { useEffect } from "react"

/**
 * Registers global keyboard shortcuts.
 *
 * @param {Object} opts
 * @param {boolean} opts.modalOpen   - true when a modal is showing
 * @param {string}  opts.activeTab   - current tab id
 * @param {Function} opts.closeModal
 * @param {Function} opts.openModal
 * @param {Function} opts.onExport
 */
export function useKeyboardShortcuts({
  modalOpen,
  activeTab,
  closeModal,
  openModal,
  onExport,
}) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && modalOpen) {
        closeModal()
        return
      }

      const mod = e.ctrlKey || e.metaKey

      if (mod && e.key === "n" && activeTab === "interviews") {
        e.preventDefault()
        openModal()
      }

      if (mod && e.key === "e" && activeTab === "interviews") {
        e.preventDefault()
        onExport()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [modalOpen, activeTab, closeModal, openModal, onExport])
}
