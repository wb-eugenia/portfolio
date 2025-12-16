import React, { createContext, useContext, useState } from 'react'

const ModalContext = createContext()

export const useModal = () => {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}

export const ModalProvider = ({ children }) => {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false)

  const openModal = () => setIsProjectModalOpen(true)
  const closeModal = () => setIsProjectModalOpen(false)

  return (
    <ModalContext.Provider value={{ isProjectModalOpen, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}
