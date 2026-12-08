import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  posts: []
}

const ACTIONS = {
  REGISTER_USER: 'REGISTER_USER',
  ADD_POST: 'ADD_POST',
  TOGGLE_LIKE: 'TOGGLE_LIKE',
  DELETE_POST: 'DELETE_POST'
}

function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.REGISTER_USER:
      return { ...state, user: action.payload }
    case ACTIONS.ADD_POST:
      return { ...state, posts: [action.payload, ...state.posts] }
    case ACTIONS.TOGGLE_LIKE: {
      const posts = state.posts.map((p) => {
        if (p.id === action.payload) {
          const liked = !p.liked
          return { ...p, liked, likes: liked ? p.likes + 1 : p.likes - 1 }
        }
        return p
      })
      return { ...state, posts }
    }
    case ACTIONS.DELETE_POST: {
      const posts = state.posts.filter((p) => p.id !== action.payload)
      return { ...state, posts }
    }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const user = JSON.parse(localStorage.getItem('rc_user'))
      const posts = JSON.parse(localStorage.getItem('rc_posts')) || []
      return { ...init, user, posts }
    } catch (e) {
      return init
    }
  })

  useEffect(() => {
    try {
      if (state.user) localStorage.setItem('rc_user', JSON.stringify(state.user))
      else localStorage.removeItem('rc_user')
    } catch (e) {}
  }, [state.user])

  useEffect(() => {
    try {
      localStorage.setItem('rc_posts', JSON.stringify(state.posts))
    } catch (e) {}
  }, [state.posts])

  return (
    <AppContext.Provider value={{ state, dispatch, ACTIONS }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  return useContext(AppContext)
}

export default AppContext
