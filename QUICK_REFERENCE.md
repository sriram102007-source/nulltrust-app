# NullTrust - Quick Reference Guide

## 🚀 Quick Start (30 seconds)

```bash
npm run dev
# Open http://localhost:3000
```

---

## 📍 Routes Map

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | `page.tsx` + `Hero.tsx` | Landing page |
| `/login` | `login/page.tsx` | Zero-trust authentication |
| `/contacts` | `contacts/page.tsx` | Contact management & verification |

---

## 🧩 Component Library

### Button
```tsx
<Button variant="primary" size="lg" fullWidth>
  Click me
</Button>
```
Variants: `primary`, `secondary`, `outline`
Sizes: `sm`, `md`, `lg`

### Input
```tsx
<Input
  label="Email"
  type="email"
  placeholder="user@company.com"
  error={error}
  helper="Help text here"
/>
```

### Card
```tsx
<Card hoverable onClick={handleClick}>
  Card content
</Card>
```

### Badge
```tsx
<Badge label="High Trust" variant="high" />
```
Variants: `low` (red), `medium` (gold), `high` (green)

---

## 🎨 Color Usage

```css
/* Primary */
bg-maroon-500          /* Main brand */
hover:bg-maroon-600    /* Hover */
active:bg-maroon-700   /* Active */

/* Neutral */
text-stone-900         /* Text */
bg-stone-50            /* Background */
border-stone-200       /* Borders */

/* Accent */
bg-gold-100            /* Medium trust background */
text-green-800         /* High trust */
text-red-800           /* Low trust/warning */
```

---

## 📝 Common Patterns

### Form Submission
```tsx
const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);
  try {
    // API call here
  } catch (err) {
    setError('Error message');
  } finally {
    setLoading(false);
  }
};
```

### Loading State
```tsx
<Button disabled={isLoading}>
  {isLoading ? 'Loading...' : 'Submit'}
</Button>
```

### Conditional Rendering
```tsx
{filteredContacts.length > 0 ? (
  <div>Contacts list</div>
) : (
  <div>No contacts</div>
)}
```

---

## 🔧 Configuration Files

### Tailwind Theme
Edit: `tailwind.config.ts`
- Custom colors
- Spacing
- Fonts
- Responsive breakpoints

### TypeScript
Edit: `tsconfig.json`
- Compiler options
- Path aliases
- Strict mode settings

### Next.js
Edit: `next.config.ts`
- Build optimizations
- Environment variables
- Custom webpack config

---

## 📊 Dummy Data

### Contacts (6 samples)
- Sarah Anderson (High Trust) ✓
- Michael Chen (High Trust) ✓
- Emma Wilson (Medium Trust) ✓
- James Rodriguez (Medium Trust) ⏳
- Lisa Thompson (Low Trust) ⚠
- David Park (High Trust) ✓

Located in: `app/contacts/page.tsx`

---

## 🔐 Zero-Trust Principles

1. **Never Trust** - Default deny access
2. **Always Verify** - Verify every request
3. **Continuous Monitoring** - Check throughout session
4. **Assume Breach** - Plan for worst case

Implemented via:
- Login verification
- Contact verification flow
- Trust level scoring
- Status indicators

---

## 🚀 Deploy Commands

```bash
# Vercel
vercel deploy

# Docker
docker build -t nulltrust .
docker run -p 3000:3000 nulltrust

# Self-hosted
npm run build && npm start

# Production check
npm run build
npm run lint
```

---

## 🧪 Development Tips

### Hot Reload
Changes auto-reload in dev mode
```bash
npm run dev
```

### Debug Mode
Chrome DevTools, React DevTools Extension

### Build Analysis
```bash
npm run build
# Check .next/static for bundle size
```

### Clean Build
```bash
rm -rf .next
npm run build
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Complete documentation |
| `ARCHITECTURE.md` | Architecture & guides |
| `API_INTEGRATION.md` | Backend integration |
| `BUILD_SUMMARY.md` | Full build summary |
| `QUICK_REFERENCE.md` | This file |

---

## ⚡ Performance Tips

- Use React DevTools Profiler
- Check bundle size: `npm run build`
- Optimize images in `public/`
- Lazy load components: `dynamic()`
- Use `React.memo` for expensive components

---

## 🔍 Debugging

### TypeScript Errors
```bash
npx tsc --noEmit
```

### ESLint Issues
```bash
npm run lint
npm run lint -- --fix
```

### Runtime Errors
Check browser console:
- Chrome DevTools (F12)
- Network tab for API calls
- React DevTools extension

---

## 📱 Responsive Breakpoints

Tailwind default breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Usage:
```tsx
<div className="block md:hidden">Mobile only</div>
<div className="hidden md:block">Desktop only</div>
```

---

## 🔐 Security Checklist

- [ ] No hardcoded secrets
- [ ] Input validation on forms
- [ ] Error messages don't leak info
- [ ] HTTPS enabled (production)
- [ ] CSRF tokens on forms (when backend added)
- [ ] Rate limiting (backend)
- [ ] Audit logging (backend)

---

## 📦 Adding Dependencies

```bash
# Install package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Check for vulnerabilities
npm audit
npm audit fix
```

---

## 🎯 Common Tasks

### Create New Page
1. Create `/app/newpage/page.tsx`
2. Add route to Header navigation
3. Export default React component

### Create New Component
1. Create `/components/NewComponent.tsx`
2. Define props interface
3. Add JSDoc comments
4. Export default component

### Update Colors
1. Edit `tailwind.config.ts`
2. Restart dev server
3. Update className references

### Add Form Field
1. Import Input component
2. Add state: `useState()`
3. Bind value and onChange
4. Add to form submission

---

## 🐛 Common Issues & Fixes

### Module not found error
→ Check file path and capitalization

### Tailwind classes not working
→ Restart dev server after config changes

### TypeScript errors
→ Check interface definitions and types

### Build fails
→ Run `npm install` again
→ Delete `node_modules` and `.next` folder

---

## 📞 Getting Help

1. Check documentation files
2. Review component source code
3. Search component JSDoc comments
4. Check TypeScript interfaces
5. Review example implementations

---

## ✨ Best Practices

✅ Use TypeScript interfaces
✅ Add JSDoc comments
✅ Keep components small
✅ Use semantic HTML
✅ Test on mobile
✅ Check accessibility
✅ Validate all inputs
✅ Handle errors gracefully

---

**NullTrust - Zero-Trust Security Platform**
*Enterprise-grade security. Never trust. Always verify.*

Last Updated: January 2026
