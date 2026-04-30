export type Status = 'lead' | 'active' | 'archived'

export type Contact = {
  id: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  status: Status
}

export const contacts: Contact[] = [
  {
    id: 1,
    firstName: 'Anna',
    lastName: 'Ivanova',
    email: 'anna@gmail.com',
    phone: '87014568998',
    status: 'archived',
  },
  {
    id: 2,
    firstName: 'Bek',
    lastName: 'Sultan',
    email: 'bek@gmail.com',
    status: 'active',
  },
  {
    id: 3,
    firstName: 'Luiza',
    lastName: 'Sapina',
    email: 'luiza@gmail.com',
    status: 'active',
  },
]
