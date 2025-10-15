import { onAuthStateChanged } from 'firebase/auth'
import React, { useEffect, useState } from 'react'

import { Outlet, Navigate } from 'react-router-dom'
import { auth } from '../firebase'
import Loader from './loader'

const Protected = () => {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user ? user : null)
    })

    return () => unsubscribe() // cleanup
  }, [])

  if (user === undefined) return <Loader/>

  if (user === null) return <Navigate to="/" replace />

  return <Outlet context={user} />
}

export default Protected
