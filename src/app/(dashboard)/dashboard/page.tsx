import { authOptions } from '@/helpers/authOptions'
import { getServerSession } from 'next-auth'

export default async function Dashboard() {
  const userName = 'Hridoy'
  const quata = 'the sectreate setting is getting started'

  const session = await getServerSession(authOptions)
  console.log(session)
  return (
    <div className="min-h-screen font-bold text-3xl flex flex-col items-center justify-center bg-gray-50 p-6 w-full">
      <h1>Welcome ,{session?.user?.name}</h1>

      <p className="text-lg text-gray-400 ">{quata}</p>
      <p className="text-lg text-gray-400 ">{session?.user?.email}</p>
    </div>
  )
}
