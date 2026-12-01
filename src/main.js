// `?inline` imports the CSS as a string instead of a separate file, so that build consists of three files
import styles from './style.css?inline';
import { initApp } from './app.js';

const style = document.createElement('style');
style.textContent = styles;
document.head.append(style);

initApp();