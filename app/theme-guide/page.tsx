export default function ThemeGuidePage() {
  const colorTokens = [
    {
      name: "Background & Foreground",
      items: [
        {
          token: "background",
          description: "Основной фон приложения",
          className: "bg-background text-foreground",
        },
        {
          token: "foreground",
          description: "Основной цвет текста",
          className: "bg-foreground text-background",
        },
      ],
    },
    {
      name: "Card",
      items: [
        {
          token: "card",
          description: "Фон карточек и панелей",
          className: "bg-card text-card-foreground border border-border",
        },
        {
          token: "card-foreground",
          description: "Текст на карточках",
          className: "bg-card-foreground text-card",
        },
      ],
    },
    {
      name: "Popover",
      items: [
        {
          token: "popover",
          description: "Фон всплывающих элементов",
          className: "bg-popover text-popover-foreground border border-border",
        },
        {
          token: "popover-foreground",
          description: "Текст во всплывающих элементах",
          className: "bg-popover-foreground text-popover",
        },
      ],
    },
    {
      name: "Primary",
      items: [
        {
          token: "primary",
          description: "Главный акцентный цвет (кнопки, ссылки)",
          className: "bg-primary text-primary-foreground",
        },
        {
          token: "primary-foreground",
          description: "Текст на primary элементах",
          className: "bg-primary-foreground text-primary",
        },
      ],
    },
    {
      name: "Secondary",
      items: [
        {
          token: "secondary",
          description: "Второстепенный акцент",
          className: "bg-secondary text-secondary-foreground",
        },
        {
          token: "secondary-foreground",
          description: "Текст на secondary элементах",
          className: "bg-secondary-foreground text-secondary",
        },
      ],
    },
    {
      name: "Muted",
      items: [
        {
          token: "muted",
          description: "Приглушенные фоны (disabled состояния)",
          className: "bg-muted text-muted-foreground",
        },
        {
          token: "muted-foreground",
          description: "Приглушенный текст (подписи, метки)",
          className: "bg-muted-foreground text-background",
        },
      ],
    },
    {
      name: "Accent",
      items: [
        {
          token: "accent",
          description: "Акцентные элементы (hover состояния)",
          className: "bg-accent text-accent-foreground",
        },
        {
          token: "accent-foreground",
          description: "Текст на акцентных элементах",
          className: "bg-accent-foreground text-accent",
        },
      ],
    },
    {
      name: "Destructive",
      items: [
        {
          token: "destructive",
          description: "Опасные действия (удаление, ошибки)",
          className: "bg-destructive text-destructive-foreground",
        },
        {
          token: "destructive-foreground",
          description: "Текст на destructive элементах",
          className: "bg-destructive-foreground text-destructive",
        },
      ],
    },
    {
      name: "Borders & Inputs",
      items: [
        {
          token: "border",
          description: "Цвет границ",
          className: "bg-background border-4 border-border text-foreground",
        },
        {
          token: "input",
          description: "Фон input полей",
          className: "bg-input text-foreground border border-border",
        },
        {
          token: "ring",
          description: "Focus ring (outline при фокусе)",
          className: "bg-background text-foreground ring-4 ring-ring",
        },
      ],
    },
  ];

  return (
    <div className="container mx-auto p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Tailwind Theme Guide</h1>
        <p className="text-muted-foreground">
          Цветовые токены из globals.css с автоматической поддержкой dark mode
        </p>
      </div>

      <div className="mb-8 p-4 bg-accent rounded-lg">
        <h2 className="font-semibold mb-2">💡 Как использовать</h2>
        <p className="text-sm text-muted-foreground mb-2">
          Используй эти классы вместо обычных цветов Tailwind (blue-500,
          gray-100 и т.д.)
        </p>
        <code className="text-xs bg-muted p-2 rounded block">
          {`<div className="bg-background text-foreground">`}
          <br />
          {`  <button className="bg-primary text-primary-foreground">`}
          <br />
          {`    Click me`}
          <br />
          {`  </button>`}
          <br />
          {`</div>`}
        </code>
      </div>

      <div className="space-y-8">
        {colorTokens.map((section) => (
          <div key={section.name}>
            <h2 className="text-2xl font-semibold mb-4">{section.name}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {section.items.map((item) => (
                <div
                  key={item.token}
                  className="border border-border rounded-lg overflow-hidden"
                >
                  <div className={`p-6 ${item.className}`}>
                    <div className="font-mono text-sm font-semibold">
                      {item.token}
                    </div>
                  </div>
                  <div className="p-4 bg-card">
                    <p className="text-sm text-muted-foreground mb-2">
                      {item.description}
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">
                      {item.className}
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-card border border-border rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Примеры использования</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2 text-sm">Карточка</h3>
            <div className="bg-card text-card-foreground p-4 rounded-lg border border-border">
              <h4 className="font-semibold">Card Title</h4>
              <p className="text-sm text-muted-foreground">
                Card description with muted text
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-sm">Кнопки</h3>
            <div className="flex gap-2">
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">
                Primary
              </button>
              <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md hover:bg-secondary/80">
                Secondary
              </button>
              <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded-md hover:bg-destructive/90">
                Destructive
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-sm">Input поле</h3>
            <input
              type="text"
              placeholder="Enter text..."
              className="bg-input text-foreground border border-border px-3 py-2 rounded-md focus:ring-2 focus:ring-ring outline-none"
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-sm">Muted элементы</h3>
            <div className="bg-muted text-muted-foreground p-3 rounded-md">
              This is muted content (disabled or less important)
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-accent/50 rounded-lg border border-border">
        <p className="text-sm">
          🌓 <strong>Совет:</strong> Переключи тему в header, чтобы увидеть как
          все цвета автоматически адаптируются к темной теме
        </p>
      </div>
    </div>
  );
}
