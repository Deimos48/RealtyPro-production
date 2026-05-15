var e=(e,t)=>()=>(e&&(t=e(e=0)),t),t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n,r,i,a,o,s,c,l,u,d=e((()=>{n={propertiesUrl:`./api/properties.json`,usersUrl:`./api/users.json`,runtimeUsersKey:`realtypro-runtime-users`},r=e=>e.ok?e.json():Promise.reject(`Ошибка: ${e.status}`),i=()=>{try{return JSON.parse(localStorage.getItem(n.runtimeUsersKey))||[]}catch(e){return console.warn(`Не удалось прочитать локально зарегистрированных пользователей.`,e),[]}},a=e=>{localStorage.setItem(n.runtimeUsersKey,JSON.stringify(e))},o=()=>fetch(n.usersUrl).then(r).then(e=>[...e.users||[],...i()]),s=()=>fetch(n.propertiesUrl).then(r),c=({email:e,password:t})=>o().then(n=>{let r=n.find(n=>n.email===e&&n.password===t);if(!r)return Promise.reject(`Неверный email или пароль`);let{password:i,...a}=r;return a}),l=({name:e,email:t,password:n,avatar:r})=>o().then(o=>{let s=t.trim().toLowerCase();if(o.some(e=>e.email.toLowerCase()===s))return Promise.reject(`Пользователь с таким email уже существует`);let c=i(),l={id:Date.now(),name:e,email:s,password:n,avatar:r};a([...c,l]);let{password:u,...d}=l;return d}),u=({email:e,name:t,avatar:n})=>(a(i().map(r=>r.email===e?{...r,name:t,avatar:n}:r)),Promise.resolve({email:e,name:t,avatar:n}))})),f,p,m,ee=e((()=>{f=e=>{let t=document.createElement(`article`);return t.className=`property-card`,t.innerHTML=`
    <div class="property-image">
      <img src="${e.image}" alt="${e.title}" loading="lazy">
      <span class="badge">${e.type}</span>
    </div>
    <div class="property-body">
      <h3>${e.title}</h3>
      <p class="property-location">⌖ ${e.location}</p>
      <div class="property-meta">
        <span>${e.bedrooms} комн.</span>
        <span>${e.bathrooms} сануз.</span>
        <span>${e.area} м²</span>
      </div>
      <div class="property-footer">
        <span class="price">${e.price}</span>
        <button class="button button-primary" type="button" data-property-id="${e.id}">Подробнее</button>
      </div>
    </div>
  `,t},p=(e,t,n)=>{e.replaceChildren(...n.map(f)),t.hidden=n.length>0},m=(e,t)=>{e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-property-id]`);n&&t(n.dataset.propertyId)})}})),h,g,_,te=e((()=>{h=(e,t)=>t===`low`?e.priceValue<1e7:t===`medium`?e.priceValue>=1e7&&e.priceValue<=2e7:t===`high`?e.priceValue>2e7:!0,g=(e,t)=>{let n=new FormData(t),r=n.get(`type`),i=n.get(`price`),a=n.get(`rooms`);return e.filter(e=>{let t=r===`all`||e.type===r,n=h(e,i),o=a===`all`||(a===`3`?e.bedrooms>=3:e.bedrooms===Number(a));return t&&n&&o})},_=({formElement:e,showAllButton:t,properties:n,renderItems:r})=>{let i=()=>r(g(n,e));e.addEventListener(`submit`,e=>{e.preventDefault(),i()}),e.addEventListener(`change`,i),e.addEventListener(`reset`,()=>{window.setTimeout(()=>r(n),0)}),t.addEventListener(`click`,()=>{e.reset(),r(n),document.querySelector(`#properties`).scrollIntoView({behavior:`smooth`,block:`start`})})}})),v,y,ne,re=e((()=>{v=(e,t,n)=>{let r=document.createElement(`div`);return r.className=`modal is-open`,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-modal`,`true`),r.setAttribute(`aria-labelledby`,`property-modal-title`),r.innerHTML=`
    <div class="modal__overlay" data-property-modal-close></div>
    <div class="modal__content">
      <button class="modal__close" type="button" aria-label="Закрыть окно" data-property-modal-close>×</button>
      <div class="modal__image">
        <img src="${e.image}" alt="${e.title}">
        <span class="badge">${e.type}</span>
      </div>
      <div class="modal__body">
        <div class="modal__top">
          <div>
            <h2 class="modal__title" id="property-modal-title">${e.title}</h2>
            <div class="modal__location">⌖ ${e.location}</div>
          </div>
          <div>
            <div class="modal__price">${e.price}</div>
            <div class="modal__price-caption">Полная стоимость</div>
          </div>
        </div>

        <div class="modal__stats">
          <div class="modal__stat"><strong>${e.bedrooms}</strong><span>Спальни</span></div>
          <div class="modal__stat"><strong>${e.bathrooms}</strong><span>Санузлы</span></div>
          <div class="modal__stat"><strong>${e.area}</strong><span>м²</span></div>
        </div>

        <section class="modal__section">
          <h3>Описание</h3>
          <p class="modal__text">${e.description||t}</p>
        </section>

        <section class="modal__section">
          <h3>Характеристики</h3>
          <div class="modal__details">
            <div class="modal__detail"><div class="modal__detail-label">Год постройки</div><div class="modal__detail-value">${e.year}</div></div>
            <div class="modal__detail"><div class="modal__detail-label">Этаж</div><div class="modal__detail-value">${e.floor}</div></div>
            <div class="modal__detail"><div class="modal__detail-label">Состояние</div><div class="modal__detail-value">${e.condition}</div></div>
            <div class="modal__detail"><div class="modal__detail-label">Парковка</div><div class="modal__detail-value">${e.parking}</div></div>
          </div>
        </section>

        <section class="modal__benefits">
          <h3>Преимущества</h3>
          <ul>${n.map(e=>`<li>${e}</li>`).join(``)}</ul>
        </section>

        <div class="modal__actions">
          <button class="button button-primary" type="button">Записаться на просмотр</button>
          <button class="button modal__secondary-button" type="button">Связаться с агентом</button>
        </div>
      </div>
    </div>
  `,r},y=({propertyId:e,properties:t,defaultDescription:n,defaultBenefits:r,onBeforeOpen:i})=>{let a=t.find(t=>t.id===Number(e));if(!a)return null;i?.();let o=v(a,n,r);return document.body.append(o),document.body.classList.add(`modal-lock`),o.querySelector(`.modal__close`).focus(),o},ne=e=>e?(e.remove(),document.body.classList.remove(`modal-lock`),null):null})),b,x,S,C,w,T,E,D,O,k,A,j=e((()=>{b=(e,t,n,r)=>{let i=e.querySelector(`#${t.id}-error`);t.classList.add(r.inputErrorClass),i&&(i.textContent=n,i.classList.add(r.errorClass))},x=(e,t,n)=>{let r=e.querySelector(`#${t.id}-error`);t.classList.remove(n.inputErrorClass),r&&(r.textContent=``,r.classList.remove(n.errorClass))},S=(e,t,n)=>{if(t.validity.valid){x(e,t,n);return}b(e,t,(t.validity.patternMismatch?t.dataset.errorMessage:``)||t.validationMessage,n)},C=e=>e.some(e=>!e.validity.valid),w=(e,t)=>{e.classList.add(t.inactiveButtonClass),e.disabled=!0},T=(e,t)=>{e.classList.remove(t.inactiveButtonClass),e.disabled=!1},E=(e,t,n)=>{if(C(e)){w(t,n);return}T(t,n)},D=(e,t)=>{let n=Array.from(e.querySelectorAll(t.inputSelector)),r=e.querySelector(t.submitButtonSelector);E(n,r,t),n.forEach(i=>{i.addEventListener(`input`,()=>{S(e,i,t),E(n,r,t)})})},O=(e,t)=>{let n=Array.from(e.querySelectorAll(t.inputSelector)),r=e.querySelector(t.submitButtonSelector);n.forEach(n=>{x(e,n,t)}),E(n,r,t)},k=(e,t=document)=>{t.querySelectorAll(e.formSelector).forEach(t=>{D(t,e)})},A=(e,t)=>{let n=Array.from(e.querySelectorAll(t.inputSelector)),r=e.querySelector(t.submitButtonSelector);return n.forEach(n=>S(e,n,t)),E(n,r,t),!C(n)}})),M,N,P,F,I,L,R,z,B,V,H,U,W,G,ie=e((()=>{j(),M={formSelector:`.auth-form`,inputSelector:`.auth-form__input`,submitButtonSelector:`.auth-form__submit`,inactiveButtonClass:`button-disabled`,inputErrorClass:`is-invalid`,errorClass:`auth-form__error_visible`},N=null,P=null,F=null,I=e=>`
  <div class="modal__overlay" data-auth-close></div>
  <div class="modal__content auth-modal">
    <button class="modal__close" type="button" aria-label="Закрыть окно" data-auth-close>×</button>
    <div class="auth-modal__body">
      <div class="auth-modal__header">
        <div class="auth-modal__icon" aria-hidden="true">👤</div>
        <h2 class="auth-modal__title" id="auth-modal-title">${e?`Вход`:`Регистрация`}</h2>
        <p class="auth-modal__subtitle">${e?`Войдите в свой аккаунт`:`Создайте новый аккаунт`}</p>
      </div>

      <p class="auth-modal__message" data-auth-message></p>

      <form class="auth-form" novalidate>
        ${e?``:`
          <div class="auth-form__field">
            <label for="auth-name">Имя</label>
            <div class="auth-form__input-wrap">
              <span class="auth-form__icon" aria-hidden="true">👤</span>
              <input class="auth-form__input" id="auth-name" type="text" name="name" placeholder="Введите ваше имя" autocomplete="name" required minlength="2" pattern="^[A-Za-zА-Яа-яЁё\\s-]{2,}$" data-error-message="Имя может содержать только буквы, пробелы и дефис.">
            </div>
            <span class="auth-form__error" id="auth-name-error"></span>
          </div>
        `}

        <div class="auth-form__field">
          <label for="auth-email">Email</label>
          <div class="auth-form__input-wrap">
            <span class="auth-form__icon" aria-hidden="true">@</span>
            <input class="auth-form__input" id="auth-email" type="email" name="email" placeholder="example@mail.com" autocomplete="email" required data-error-message="Введите email в формате example@mail.com.">
          </div>
          <span class="auth-form__error" id="auth-email-error"></span>
        </div>

        <div class="auth-form__field">
          <label for="auth-password">Пароль</label>
          <div class="auth-form__input-wrap">
            <span class="auth-form__icon" aria-hidden="true">🔒</span>
            <input class="auth-form__input" id="auth-password" type="password" name="password" placeholder="Введите пароль" autocomplete="${e?`current-password`:`new-password`}" required minlength="6">
            <button class="auth-form__toggle-password" type="button" data-password-toggle aria-label="Показать пароль">👁</button>
          </div>
          <span class="auth-form__error" id="auth-password-error"></span>
        </div>

        ${e?`
          <div class="auth-form__row">
            <label class="auth-form__remember">
              <input type="checkbox" name="remember">
              <span>Запомнить меня</span>
            </label>
            <button class="auth-form__link" type="button" data-forgot-password>Забыли пароль?</button>
          </div>
        `:``}

        <button class="button button-primary auth-form__submit" type="submit">${e?`Войти`:`Зарегистрироваться`}</button>
      </form>

      <p class="auth-modal__switch">
        ${e?`Нет аккаунта?`:`Уже есть аккаунт?`}
        <button class="auth-modal__switch-button" type="button" data-auth-switch>${e?`Зарегистрироваться`:`Войти`}</button>
      </p>

      <div class="auth-modal__divider"><span>Или продолжите с</span></div>

      <div class="auth-modal__socials">
        <button class="auth-modal__social" type="button" data-social="Google">G Google</button>
        <button class="auth-modal__social" type="button" data-social="Facebook">f Facebook</button>
      </div>
    </div>
  </div>
`,L=e=>{let t=document.createElement(`div`);return t.className=`modal is-open`,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.setAttribute(`aria-labelledby`,`auth-modal-title`),t.dataset.mode=e?`login`:`register`,t.innerHTML=I(e),t},R=e=>{let t=N.querySelector(`[data-auth-message]`);t.textContent=e,t.classList.add(`is-visible`)},z=()=>{let e=N.querySelector(`.auth-form`);k(M,N),O(e,M)},B=()=>{let e=N.dataset.mode!==`login`;N.dataset.mode=e?`login`:`register`,N.innerHTML=I(e),z(),N.querySelector(e?`input[name='email']`:`input[name='name']`).focus()},V=e=>{let t=e.parentElement.querySelector(`input`),n=t.type===`password`;t.type=n?`text`:`password`,e.textContent=n?`🙈`:`👁`,e.setAttribute(`aria-label`,n?`Скрыть пароль`:`Показать пароль`)},H=async e=>{if(!A(e,M))return;let t=e.elements.email.value.trim(),n=e.elements.name?.value.trim()||t.split(`@`)[0],r={name:n,email:t,password:e.elements.password.value,avatar:`https://ui-avatars.com/api/?name=${encodeURIComponent(n||t)}&background=2563eb&color=fff`},i=e.querySelector(`.auth-form__submit`),a=i.textContent;i.textContent=`Отправляем...`,i.disabled=!0;try{await F?.({mode:N.dataset.mode,user:r}),P?.(r),G()}catch(e){R(`Не удалось выполнить запрос: ${e}`),i.textContent=a,i.disabled=!1}},U=()=>{N.addEventListener(`click`,e=>{if(e.target.closest(`[data-auth-close]`)){G();return}if(e.target.closest(`[data-auth-switch]`)){B();return}let t=e.target.closest(`[data-password-toggle]`);if(t){V(t);return}let n=e.target.closest(`[data-social]`);if(n){R(`В этой версии вход через ${n.dataset.social} пока демонстрационный.`);return}e.target.closest(`[data-forgot-password]`)&&R(`Восстановление пароля будет подключено вместе с API.`)}),N.addEventListener(`submit`,e=>{e.target.classList.contains(`auth-form`)&&(e.preventDefault(),H(e.target))})},W=({isLoginMode:e=!0,onLogin:t,onSubmit:n,onBeforeOpen:r}={})=>{r?.(),G(),P=t,F=n,N=L(e),document.body.append(N),document.body.classList.add(`modal-lock`),U(),z(),N.querySelector(`input[name='email']`).focus()},G=()=>{N&&(N.remove(),N=null,P=null,F=null,document.body.classList.remove(`modal-lock`))}})),K,q,J,Y,X,Z,ae,oe,Q,se,$,ce=e((()=>{j(),K={formSelector:`.profile-form`,inputSelector:`.profile-form__input`,submitButtonSelector:`.profile-form__submit`,inactiveButtonClass:`button-disabled`,inputErrorClass:`is-invalid`,errorClass:`profile-form__error_visible`},q=null,J=null,Y=null,X=e=>`
  <div class="modal__overlay" data-profile-close></div>
  <div class="modal__content profile-modal">
    <button class="modal__close" type="button" aria-label="Закрыть окно" data-profile-close>×</button>
    <div class="profile-modal__body">
      <div class="profile-modal__header">
        <img class="profile-modal__avatar" src="${e.avatar}" alt="${e.name}">
        <div>
          <h2 class="profile-modal__title" id="profile-modal-title">Профиль</h2>
          <p class="profile-modal__email">${e.email}</p>
        </div>
      </div>

      <form class="profile-form" novalidate>
        <div class="profile-form__field">
          <label for="profile-name">Имя</label>
          <input class="profile-form__input" id="profile-name" type="text" name="name" value="${e.name}" required minlength="2" pattern="^[A-Za-zА-Яа-яЁё\\s-]{2,}$" data-error-message="Имя может содержать только буквы, пробелы и дефис.">
          <span class="profile-form__error" id="profile-name-error"></span>
        </div>

        <div class="profile-form__field">
          <label for="profile-avatar">Ссылка на аватар</label>
          <input class="profile-form__input" id="profile-avatar" type="url" name="avatar" value="${e.avatar}" required data-error-message="Введите корректную ссылку на изображение.">
          <span class="profile-form__error" id="profile-avatar-error"></span>
        </div>

        <div class="profile-modal__actions">
          <button class="button button-primary profile-form__submit" type="submit">Сохранить</button>
          <button class="button profile-modal__logout" type="button" data-profile-logout>Выйти</button>
        </div>
      </form>
    </div>
  </div>
`,Z=e=>{let t=document.createElement(`div`);return t.className=`modal is-open`,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.setAttribute(`aria-labelledby`,`profile-modal-title`),t.innerHTML=X(e),t},ae=()=>{let e=q.querySelector(`.profile-form`);k(K,q),O(e,K)},oe=e=>{if(!A(e,K))return;let t={name:e.elements.name.value.trim(),avatar:e.elements.avatar.value.trim()};J?.(t),$()},Q=()=>{q.addEventListener(`click`,e=>{if(e.target.closest(`[data-profile-close]`)){$();return}e.target.closest(`[data-profile-logout]`)&&(Y?.(),$())}),q.addEventListener(`submit`,e=>{e.target.classList.contains(`profile-form`)&&(e.preventDefault(),oe(e.target))})},se=({user:e,onSave:t,onLogout:n,onBeforeOpen:r}={})=>{e&&(r?.(),$(),J=t,Y=n,q=Z(e),document.body.append(q),document.body.classList.add(`modal-lock`),Q(),ae(),q.querySelector(`input[name='name']`).focus())},$=()=>{q&&(q.remove(),q=null,J=null,Y=null,document.body.classList.remove(`modal-lock`))}})),le,ue=e((()=>{le=(e,t)=>{e.addEventListener(`click`,()=>{let n=t.classList.toggle(`is-open`);e.setAttribute(`aria-expanded`,String(n))}),t.addEventListener(`click`,n=>{n.target.tagName===`A`&&(t.classList.remove(`is-open`),e.setAttribute(`aria-expanded`,`false`))})}}));t((async()=>{d(),ee(),te(),re(),ie(),ce(),ue();var e=`realtypro-user`,t=document.querySelector(`#property-list`),n=document.querySelector(`#empty-state`),r=document.querySelector(`#search-form`),i=document.querySelector(`#show-all`),a=document.querySelector(`.nav-toggle`),o=document.querySelector(`.main-nav`),f=document.querySelector(`#auth-open-button`),h=null,g=[],v=null,b=``,x=[],S=e=>p(t,n,e),C=e=>{t.replaceChildren(),n.hidden=!1,n.textContent=e},w=()=>{try{return JSON.parse(localStorage.getItem(e))}catch(e){return console.warn(`Не удалось прочитать сохранённый профиль.`,e),null}},T=t=>{let n={name:t.name,email:t.email,avatar:t.avatar};v=n,localStorage.setItem(e,JSON.stringify(n)),j(n)},E=()=>{v=null,localStorage.removeItem(e),A()},D=()=>{h=ne(h)},O=()=>{D(),G(),$()},k=e=>{h=y({propertyId:e,properties:g,defaultDescription:b,defaultBenefits:x,onBeforeOpen:()=>{G(),$(),D()}})};function A(){f.classList.add(`button`,`button-primary`),f.classList.remove(`header-user`),f.textContent=`Войти`,f.setAttribute(`aria-label`,`Войти`)}function j(e){f.classList.remove(`button`,`button-primary`),f.classList.add(`header-user`),f.innerHTML=`<img src="${e.avatar}" alt="${e.name}"><span>${e.name}</span>`,f.setAttribute(`aria-label`,`Открыть профиль ${e.name}`)}var M=({mode:e,user:t})=>e===`register`?l(t):c(t),N=()=>{se({user:v,onSave:e=>{u({...v,...e}).then(T)},onLogout:E,onBeforeOpen:O})};(()=>{let e=w();if(e?.name&&e?.email&&e?.avatar){v=e,j(v);return}A()})(),await(async()=>{C(`Загружаем актуальные предложения...`);try{let e=await s();g=e.properties||[],b=e.defaultDescription||``,x=e.defaultBenefits||[],S(g)}catch(e){console.error(`Не удалось получить данные из локального JSON.`,e),C(`Не удалось загрузить данные каталога. Проверьте public/api/properties.json.`);return}_({formElement:r,showAllButton:i,properties:g,renderItems:S})})(),m(t,k),le(a,o),f.addEventListener(`click`,()=>{if(v){N();return}W({isLoginMode:!0,onLogin:T,onSubmit:M,onBeforeOpen:D})}),document.addEventListener(`click`,e=>{e.target.closest(`[data-property-modal-close]`)&&D()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&O()})}))();