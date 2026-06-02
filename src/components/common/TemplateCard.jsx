import { Link } from 'react-router-dom'
import {
  FaEye,
  FaEdit,
  FaTrash,
  FaClipboardList,
  FaCalendarAlt
} from 'react-icons/fa'


const TemplateCard = ({ template, onDelete }) => {
  const id = template.id

  return (
    <div className='template-card'>
      <div className='template-card-content'>
        <div className='template-icon'>
          <FaClipboardList />
        </div>

        <div className='template-details'>
          <h4>{template.name}</h4>

          <p>{template.description || 'No description available'}</p>

          <div className='template-footer-info'>
            <span>
              <FaCalendarAlt />
              Template ID : {id}
            </span>
          </div>
        </div>
      </div>

      <div className='template-actions'>
        <Link to={`/templates/${id}`} className='view-btn'>
          <FaEye />
        </Link>

        <Link to={`/templates/edit/${id}`} className='edit-btn'>
          <FaEdit />
        </Link>

        <button
          type='button'
          className='delete-btn'
          onClick={() => onDelete(id)}
        >
          <FaTrash />
        </button>
      </div>
    </div>
  )
}

export default TemplateCard
