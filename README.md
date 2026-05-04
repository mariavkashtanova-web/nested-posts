# Nested Posts

A Vue 3 app for writing and browsing threaded posts. Posts can nest infinitely - each one can have children, which can have children, and so on. There's read/unread tracking that bubbles up the tree, a right-click context menu, and everything persists in localStorage so nothing is lost on reload.

## What's inside

**Recursive components** - `PostDisplay` and `PostList` render child posts by calling themselves, so the nesting has no hardcoded depth limit.

**Custom persistence composables** - `useStored`, `useStoredSet`, and `useStoredMap` in `src/composables/stored.ts` keep Vue reactive state synced to localStorage automatically. They share an in-memory cache so the same key isn't read from storage twice.

**Pinia store with a tree structure** - posts live in a `Map` keyed by ID. Deleting a post recursively cleans up its descendants. Toggling read state walks up the ancestor chain and updates unread counts along the way.

**Native HTML Popover API** - `VPopover.vue` wraps the browser's built-in `popover` attribute. The context menu uses CSS Anchor Positioning (`anchor-name` / `position-anchor`) for placement.

**`provide` / `inject` for expand state** - rather than threading expand/collapse props down through multiple levels, `PostListItem` provides the state and deeply nested children inject it.

**`defineModel`** - form inputs and `PostEditor` use Vue 3.4's `defineModel` macro for two-way binding.

## Stack

- Vue 3
- TypeScript
- Pinia
- Vue Router 4
- Tailwind CSS 4
- Vite 5

## Setup

```sh
pnpm install
pnpm dev
```

```sh
pnpm build   # type-check + production build
pnpm lint
```
