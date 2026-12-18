import { useLocation } from 'preact-iso'

export function NotFoundPage() {
  const { path } = useLocation()

  return (
    <section class="page-section">
      <h1>404 - Page Not Found</h1>
      <p class="page-lead">
        指定されたパス <code>{path}</code> に対応するページは見つかりませんでした。
      </p>
      <div class="page-actions">
        <a href="/" class="nav-button">
          ホームへ戻る
        </a>
      </div>
    </section>
  )
}
