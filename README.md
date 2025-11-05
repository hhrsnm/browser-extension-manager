# Frontend Mentor - Browser extensions manager UI solution

This is a solution to the [Browser extensions manager UI challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/browser-extension-manager-ui-yNZnOfsMAp). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Toggle extensions between active and inactive states
- Filter active and inactive extensions
- Remove extensions from the list
- Select their color theme
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Desktop Light Theme](./public/assets/images/screenshots/desktop_light.png)
![Desktop Dark Theme](./public/assets/images/screenshots/desktop_dark.png)

### Links

- Solution URL: [Browser Extension Manager using Tailwind CSS, HTML, CSS, JavaScript](https://www.frontendmentor.io/solutions/browser-extension-manager-using-tailwind-css-html-css-javascript-4XhMi_3_O4)
- Live Site URL: [Browser Extension Manager](https://browser-extension-manager-hhrsnm.vercel.app/)

## My process

### Built with

- HTML
- CSS
- Javascript
- [Tailwind CSS](https://tailwindcss.com/)
- Mobile-First Approach

### What I learned

I learned how to use Tailwind CSS, and discovered it makes designing responsive websites incredibly easy and allows me to quickly build complex UIs using its utility-first classes.

```html
<div class="flex flex-col justify-center gap-4 items-center text-center sm:flex-row sm:justify-between sm:mt-4">
    ...
</div>
```

```css
@utilities filter-btn {
  @apply bg-(--color-neutral-0) cursor-pointer rounded-full py-2 px-4  shadow-xs border-2 border-(--color-neutral-200) text-xl text-center  flex justify-center  items-center focus:outline-2 focus:outline-(--color-red-500)
}
```

### Useful resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs/installation/using-vite) - This helped me for implementing tailwind css in the website. It's really understand and I will use it going forward.
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS) - This helped me for implementing vanila CSS in the website. I really liked how they put a description and example to each property of CSS.

## Author

- Github - [Heherson Aledia](https://github.com/hhrsnm)
- Frontend Mentor - [@hhrsnm](https://www.frontendmentor.io/profile/hhrsnm)
- LinkedIn - [Heherson Aledia](www.linkedin.com/in/heherson-aledia-ba7b60310)
