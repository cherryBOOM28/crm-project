import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import {
  type Contact,
  contacts as contactList,
  type Status,
} from './mocks/contacts'

type FormValues = Omit<Contact, 'id'> // "как Contact, но без id" (id генерируется при сабмите, вводить его руками не нужно)
export type StatusFilter = 'all' | Status

function App() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [formValues, setFormValues] = useState<FormValues>({
    firstName: '',
    lastName: '',
    email: '',
    status: 'lead',
  })
  const [searchTerm, setSearchTerm] = useState('') // обновляется мгновенно на каждую букву, управляет value инпута (поле отзывчивое)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setContacts(contactList) // кладёт данные в contacts через сеттер setContacts
      setIsLoading(false)
    }, 1000) // useEffect отработал быстро и завершился. Секунду «ждал» таймер, а не эффект. Эффект просто «завёл будильник» и ушёл.
  }, [])

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault() // чтобы браузер не перезагружал страницу (дефолтное поведение <form>)
      const newContact: Contact = { id: Date.now(), ...formValues }
      setContacts((prev) => [...prev, newContact]) // функциональное обновление стейта (безопаснее, чем setContacts([...contacts, newContact]), если апдейтов может быть несколько подряд)
      setFormValues({ firstName: '', lastName: '', email: '', status: 'lead' })
    },
    [formValues],
  )

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesStatus =
        statusFilter === 'all' || contact.status === statusFilter
      const matchesSearch =
        contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.lastName.toLowerCase().includes(searchTerm.toLowerCase())
      // есть ли внутри имени контакта тот текст, что ввёл пользователь?
      return matchesSearch && matchesStatus
    })
  }, [contacts, searchTerm, statusFilter])
  //  в зависимости идут значения из компонента, от которых зависит вычисление. Не промежуточные результаты внутри, а входные данные. Задай себе вопрос: «что должно поменяться снаружи, чтобы список надо было пересчитать?»

  return (
    <div>
      <div>
        <label>Search</label>
        <input
          placeholder="Search here..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
        >
          <option value="all">All</option>
          <option value="lead">Lead</option>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </select>
      </div>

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

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {filteredContacts.map((contact) => (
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
      )}
    </div>
  )
}

export default App
