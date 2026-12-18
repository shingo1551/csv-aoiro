import { useLocation } from 'preact-iso'

export function AboutPage() {
  const { route } = useLocation()

  return (
    <section class="page-section">
      <h1>About</h1>
      <p class="page-lead">
        このアプリは Preact + Vite + <code>preact-iso</code> で構築され、Cloudflare Workers（Static Assets）の SPA ルーティングに対応しています。
      </p>
      <div class="page-actions">
        <a href="/" class="nav-button">
          ホームへ戻る
        </a>
        <button
          type="button"
          class="counter"
          onClick={() => route('/missing-page')}
        >
          404 ページを確認
        </button>
      </div>
    </section>
  )
}
