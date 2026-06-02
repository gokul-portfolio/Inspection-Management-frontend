import TextInput from '../form/TextInput'
import TextArea from '../form/TextArea'
import SelectInput from '../form/SelectInput'
import CheckboxInput from '../form/CheckboxInput'

const categoryOptions = [
  { value: 'safety', label: 'Safety' },
  { value: 'quality', label: 'Quality' },
  { value: 'compliance', label: 'Compliance' },
  { value: 'operational', label: 'Operational' }
]

const TemplateForm = ({ formData, onChange, onSubmit, submitting, mode = 'Create' }) => {
  return (
    <form onSubmit={onSubmit} className="template-form">
      <TextInput
        label="Template Title"
        name="title"
        value={formData.title}
        onChange={onChange}
        placeholder="Enter template title"
        required
      />

      <TextArea
        label="Description"
        name="description"
        value={formData.description}
        onChange={onChange}
        rows={5}
        placeholder="Enter a short description"
        required
      />

      <SelectInput
        label="Category"
        name="category"
        value={formData.category}
        onChange={onChange}
        options={categoryOptions}
        required
      />

      <CheckboxInput
        label="Active"
        name="isActive"
        checked={formData.isActive}
        onChange={onChange}
      />

      <div className="d-flex justify-content-end mt-4">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? `${mode}...` : `${mode} Template`}
        </button>
      </div>
    </form>
  )
}

export default TemplateForm
