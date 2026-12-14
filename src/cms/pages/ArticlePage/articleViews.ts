export const ARTICLE_VIEWS = [
    { key: 'web', label: 'Web view' },
    { key: 'mobile', label: 'Mobile view' },
    { key: 'social', label: 'Social card' },
] as const;

export type ArticleView = (typeof ARTICLE_VIEWS)[number]['key'];

// Only known values are accepted from the query string; anything else falls back to web.
export function resolveArticleView(value: string | null): ArticleView {
    return ARTICLE_VIEWS.find((v) => v.key === value)?.key ?? 'web';
}
