import { act, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { App } from '../app/app'

const WAIT_STEP_MS = 20
const WAIT_STEPS = 250

const isWaitingForPage = () => document.querySelector('.ms-route-wait') !== null

export const renderRoute = async (path: string) => {
  const result = render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  for (let step = 0; step < WAIT_STEPS && isWaitingForPage(); step += 1) {
    await act(() => new Promise((resolve) => setTimeout(resolve, WAIT_STEP_MS)))
  }
  return result
}
