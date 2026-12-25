import {$} from './shop.js';import './page.js';import {turner,drag} from './turn.js';
const c=$('.turn');drag(c,turner(c,c.dataset.f));
