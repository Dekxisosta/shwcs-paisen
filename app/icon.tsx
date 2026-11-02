import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
export const size = { width: 32, height: 32 }
export const contentType = 'image/png'
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#7B5EA7',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 413 406"
          width="32"
          height="32"
        >
          <path
            fill="#fff"
            d="M206.5 100c50 0 90.5 40.5 90.5 90.5S256.5 281 206.5 281 116 240.5 116 190.5 156.5 100 206.5 100z"
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
