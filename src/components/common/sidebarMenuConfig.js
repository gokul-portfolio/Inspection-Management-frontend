import {
  FaTachometerAlt,
  FaClipboardList,
  FaExclamationTriangle,
  FaFileAlt
} from 'react-icons/fa'

export const adminMenu = [
  {
    section: 'MAIN',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: FaTachometerAlt, end: true }
    ]
  },
  {
    section: 'AUDIT MANAGEMENT',
    items: [
      { label: 'Templates', path: '/templates', icon: FaFileAlt },
      { label: 'Questions', path: '/questions', icon: FaClipboardList },
      { label: 'Corrective Actions', path: '/corrective-actions', icon: FaExclamationTriangle }
    ]
  }
]

export const userMenu = [
  {
    section: 'MAIN',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: FaTachometerAlt, end: true }
    ]
  },
  {
    section: 'AUDIT MANAGEMENT',
    items: [
      { label: 'Templates', path: '/templates', icon: FaFileAlt },
      { label: 'Questions', path: '/questions', icon: FaClipboardList },
      { label: 'Corrective Actions', path: '/corrective-actions', icon: FaExclamationTriangle }
    ]
  }
]
