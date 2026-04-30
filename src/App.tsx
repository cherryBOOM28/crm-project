import { useState } from 'react'
import './App.css'
import {
  type Contact,
  contacts as contactList,
  type Status,
} from './mocks/contacts'

type FormValues = Omit<Contact, 'id'>

function App() {
  const [contacts, setContacts] = useState<Contact[]>(contactList)
  const [formValues, setFormValues] = useState<FormValues>({
    firstName: '',
    lastName: '',
    email: '',
    status: 'lead',
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newContact: Contact = { id: Date.now(), ...formValues }
    setContacts((prev) => [...prev, newContact])
    setFormValues({ firstName: '', lastName: '', email: '', status: 'lead' })
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="First name"
          value={formValues.firstName}
          onChange={(e) =>
            setFormValues({ ...formValues, firstName: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Last name"
          value={formValues.lastName}
          onChange={(e) =>
            setFormValues({ ...formValues, lastName: e.target.value })
          }
        />
        <input
          type="email"
          placeholder="Email"
          value={formValues.email}
          onChange={(e) =>
            setFormValues({ ...formValues, email: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Phone"
          value={formValues.phone ?? ''}
          onChange={(e) =>
            setFormValues({ ...formValues, phone: e.target.value })
          }
        />
        <select
          value={formValues.status}
          onChange={(e) =>
            setFormValues({ ...formValues, status: e.target.value as Status })
          }
        >
          <option value="lead">Lead</option>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </select>
        <button type="submit">Add</button>
      </form>
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <p>
              {contact.firstName} {contact.lastName}
            </p>
            <p>{contact.email}</p>
            {contact.phone && <p>{contact.phone}</p>}
            <p>{contact.status}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
