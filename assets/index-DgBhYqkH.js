var e=(e,t)=>()=>(e&&(t=e(e=0)),t),t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n,r,i,a,o,s,c,l,u,d,f,p,ee,m,te,ne,re=e((()=>{n={baseUrl:`https://dummyjson.com`,runtimeUsersKey:`realtypro-runtime-users`,viewingRequestsKey:`realtypro-viewing-requests`,headers:{"Content-Type":`application/json`}},r=`Прекрасная недвижимость в отличном месте. Современный ремонт, удобная планировка, развитая инфраструктура. Рядом находятся школы, детские сады, торговые центры и парки. Отличная транспортная доступность. Идеально подходит для комфортного проживания.`,i=[`Панорамные окна с видом на город`,`Современная система вентиляции и кондиционирования`,`Охраняемая территория и консьерж-сервис`],a=[{title:`Современная квартира в центре`,location:`Москва, ЦАО, Тверская`,bedrooms:3,bathrooms:2,area:95,type:`Квартира`,year:`2020`,floor:`5 из 12`,condition:`Отличное`,parking:`Есть`},{title:`Уютная студия с видом на парк`,location:`Москва, САО, Сокол`,bedrooms:1,bathrooms:1,area:42,type:`Студия`,year:`2018`,floor:`9 из 17`,condition:`Хорошее`,parking:`Подземная`},{title:`Пентхаус премиум класса`,location:`Москва, ЦАО, Пресня`,bedrooms:4,bathrooms:3,area:185,type:`Пентхаус`,year:`2022`,floor:`21 из 21`,condition:`Премиум`,parking:`2 места`},{title:`Семейная квартира`,location:`Москва, ЮЗАО, Теплый Стан`,bedrooms:2,bathrooms:1,area:68,type:`Квартира`,year:`2016`,floor:`7 из 14`,condition:`Готова к въезду`,parking:`Во дворе`},{title:`Квартира с евроремонтом`,location:`Москва, ЗАО, Кунцево`,bedrooms:3,bathrooms:2,area:102,type:`Квартира`,year:`2019`,floor:`11 из 18`,condition:`Евроремонт`,parking:`Есть`},{title:`Апартаменты в новостройке`,location:`Москва, СВАО, ВДНХ`,bedrooms:2,bathrooms:1,area:56,type:`Апартаменты`,year:`2024`,floor:`4 из 16`,condition:`Без отделки`,parking:`Можно купить`}],o=e=>e.ok?e.json():Promise.reject(`Ошибка: ${e.status}`),s=e=>`${new Intl.NumberFormat(`ru-RU`).format(e)} ₽`,c=(e,t)=>{let n=a[t%a.length],i=Math.max(45e5,Math.round(e.price*12e4));return{...n,id:e.id,price:s(i),priceValue:i,image:e.thumbnail||e.images?.[0],description:e.description||r,rating:e.rating,source:`dummyjson`}},l=e=>{let t=[e.firstName,e.lastName].filter(Boolean).join(` `)||e.username||e.email;return{id:e.id,name:t,email:e.email,password:e.password,avatar:e.image||`https://ui-avatars.com/api/?name=${encodeURIComponent(t)}&background=2563eb&color=fff`}},u=e=>{try{return JSON.parse(localStorage.getItem(e))||[]}catch(e){return console.warn(`Не удалось прочитать локальные данные.`,e),[]}},d=(e,t)=>{localStorage.setItem(e,JSON.stringify(t))},f=()=>fetch(`${n.baseUrl}/users?limit=100`,{headers:n.headers}).then(o).then(e=>(e.users||[]).map(l)),p=()=>f().then(e=>[...e,...u(n.runtimeUsersKey)]),ee=()=>fetch(`${n.baseUrl}/products/category/home-decoration?limit=${a.length}`,{headers:n.headers}).then(o).then(e=>({defaultDescription:r,defaultBenefits:i,properties:(e.products||[]).slice(0,a.length).map(c)})),m=({email:e,password:t})=>p().then(n=>{let r=e.trim().toLowerCase(),i=n.find(e=>e.email.toLowerCase()===r&&e.password===t);if(!i)return Promise.reject(`Неверный email или пароль`);let{password:a,...o}=i;return o}),te=({name:e,email:t,password:r,avatar:i})=>p().then(a=>{let o=t.trim().toLowerCase();if(a.some(e=>e.email.toLowerCase()===o))return Promise.reject(`Пользователь с таким email уже существует`);let s=u(n.runtimeUsersKey),c={id:Date.now(),name:e,email:o,password:r,avatar:i};d(n.runtimeUsersKey,[...s,c]);let{password:l,...f}=c;return f}),ne=({id:e,email:t,name:r,avatar:i})=>{let a=u(n.runtimeUsersKey).map(e=>e.email===t?{...e,name:r,avatar:i}:e);return d(n.runtimeUsersKey,a),Promise.resolve({id:e,email:t,name:r,avatar:i})}})),h,g,_,ie=e((()=>{h=e=>{let t=document.createElement(`article`);return t.className=`property-card`,t.innerHTML=`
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
  `,t},g=(e,t,n)=>{e.replaceChildren(...n.map(h)),t.hidden=n.length>0},_=(e,t)=>{e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-property-id]`);n&&t(n.dataset.propertyId)})}})),v,y,b,ae=e((()=>{v=(e,t)=>t===`low`?e.priceValue<1e7:t===`medium`?e.priceValue>=1e7&&e.priceValue<=2e7:t===`high`?e.priceValue>2e7:!0,y=(e,t)=>{let n=new FormData(t),r=n.get(`type`),i=n.get(`price`),a=n.get(`rooms`);return e.filter(e=>{let t=r===`all`||e.type===r,n=v(e,i),o=a===`all`||(a===`3`?e.bedrooms>=3:e.bedrooms===Number(a));return t&&n&&o})},b=({formElement:e,showAllButton:t,properties:n,renderItems:r})=>{let i=()=>r(y(n,e));e.addEventListener(`submit`,e=>{e.preventDefault(),i()}),e.addEventListener(`change`,i),e.addEventListener(`reset`,()=>{window.setTimeout(()=>r(n),0)}),t.addEventListener(`click`,()=>{e.reset(),r(n),document.querySelector(`#properties`).scrollIntoView({behavior:`smooth`,block:`start`})})}})),x,oe,se,ce=e((()=>{x=(e,t,n)=>{let r=document.createElement(`div`);return r.className=`modal is-open`,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-modal`,`true`),r.setAttribute(`aria-labelledby`,`property-modal-title`),r.innerHTML=`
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
  `,r},oe=({propertyId:e,properties:t,defaultDescription:n,defaultBenefits:r,onBeforeOpen:i})=>{let a=t.find(t=>t.id===Number(e));if(!a)return null;i?.();let o=x(a,n,r);return document.body.append(o),document.body.classList.add(`modal-lock`),o.querySelector(`.modal__close`).focus(),o},se=e=>e?(e.remove(),document.body.classList.remove(`modal-lock`),null):null})),S,C,w,T,E,D,O,k,A,j,M,N=e((()=>{S=(e,t,n,r)=>{let i=e.querySelector(`#${t.id}-error`);t.classList.add(r.inputErrorClass),i&&(i.textContent=n,i.classList.add(r.errorClass))},C=(e,t,n)=>{let r=e.querySelector(`#${t.id}-error`);t.classList.remove(n.inputErrorClass),r&&(r.textContent=``,r.classList.remove(n.errorClass))},w=(e,t,n)=>{if(t.validity.valid){C(e,t,n);return}S(e,t,(t.validity.patternMismatch?t.dataset.errorMessage:``)||t.validationMessage,n)},T=e=>e.some(e=>!e.validity.valid),E=(e,t)=>{e.classList.add(t.inactiveButtonClass),e.disabled=!0},D=(e,t)=>{e.classList.remove(t.inactiveButtonClass),e.disabled=!1},O=(e,t,n)=>{if(T(e)){E(t,n);return}D(t,n)},k=(e,t)=>{let n=Array.from(e.querySelectorAll(t.inputSelector)),r=e.querySelector(t.submitButtonSelector);O(n,r,t),n.forEach(i=>{i.addEventListener(`input`,()=>{w(e,i,t),O(n,r,t)})})},A=(e,t)=>{let n=Array.from(e.querySelectorAll(t.inputSelector)),r=e.querySelector(t.submitButtonSelector);n.forEach(n=>{C(e,n,t)}),O(n,r,t)},j=(e,t=document)=>{t.querySelectorAll(e.formSelector).forEach(t=>{k(t,e)})},M=(e,t)=>{let n=Array.from(e.querySelectorAll(t.inputSelector)),r=e.querySelector(t.submitButtonSelector);return n.forEach(n=>w(e,n,t)),O(n,r,t),!T(n)}})),P,F,I,L,R,z,B,V,H,U,W,G,K,q,le=e((()=>{N(),P={formSelector:`.auth-form`,inputSelector:`.auth-form__input`,submitButtonSelector:`.auth-form__submit`,inactiveButtonClass:`button-disabled`,inputErrorClass:`is-invalid`,errorClass:`auth-form__error_visible`},F=null,I=null,L=null,R=e=>`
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
`,z=e=>{let t=document.createElement(`div`);return t.className=`modal is-open`,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.setAttribute(`aria-labelledby`,`auth-modal-title`),t.dataset.mode=e?`login`:`register`,t.innerHTML=R(e),t},B=e=>{let t=F.querySelector(`[data-auth-message]`);t.textContent=e,t.classList.add(`is-visible`)},V=()=>{let e=F.querySelector(`.auth-form`);j(P,F),A(e,P)},H=()=>{let e=F.dataset.mode!==`login`;F.dataset.mode=e?`login`:`register`,F.innerHTML=R(e),V(),F.querySelector(e?`input[name='email']`:`input[name='name']`).focus()},U=e=>{let t=e.parentElement.querySelector(`input`),n=t.type===`password`;t.type=n?`text`:`password`,e.textContent=n?`🙈`:`👁`,e.setAttribute(`aria-label`,n?`Скрыть пароль`:`Показать пароль`)},W=async e=>{if(!M(e,P))return;let t=e.elements.email.value.trim(),n=e.elements.name?.value.trim()||t.split(`@`)[0],r={name:n,email:t,password:e.elements.password.value,avatar:`https://ui-avatars.com/api/?name=${encodeURIComponent(n||t)}&background=2563eb&color=fff`},i=e.querySelector(`.auth-form__submit`),a=i.textContent;i.textContent=`Отправляем...`,i.disabled=!0;try{await L?.({mode:F.dataset.mode,user:r}),I?.(r),q()}catch(e){B(`Не удалось выполнить запрос: ${e}`),i.textContent=a,i.disabled=!1}},G=()=>{F.addEventListener(`click`,e=>{if(e.target.closest(`[data-auth-close]`)){q();return}if(e.target.closest(`[data-auth-switch]`)){H();return}let t=e.target.closest(`[data-password-toggle]`);if(t){U(t);return}let n=e.target.closest(`[data-social]`);if(n){B(`В этой версии вход через ${n.dataset.social} пока демонстрационный.`);return}e.target.closest(`[data-forgot-password]`)&&B(`Восстановление пароля будет подключено вместе с API.`)}),F.addEventListener(`submit`,e=>{e.target.classList.contains(`auth-form`)&&(e.preventDefault(),W(e.target))})},K=({isLoginMode:e=!0,onLogin:t,onSubmit:n,onBeforeOpen:r}={})=>{r?.(),q(),I=t,L=n,F=z(e),document.body.append(F),document.body.classList.add(`modal-lock`),G(),V(),F.querySelector(`input[name='email']`).focus()},q=()=>{F&&(F.remove(),F=null,I=null,L=null,document.body.classList.remove(`modal-lock`))}})),J,Y,X,Z,Q,ue,de,fe,pe,me,$,he=e((()=>{N(),J={formSelector:`.profile-form`,inputSelector:`.profile-form__input`,submitButtonSelector:`.profile-form__submit`,inactiveButtonClass:`button-disabled`,inputErrorClass:`is-invalid`,errorClass:`profile-form__error_visible`},Y=null,X=null,Z=null,Q=e=>`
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
`,ue=e=>{let t=document.createElement(`div`);return t.className=`modal is-open`,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.setAttribute(`aria-labelledby`,`profile-modal-title`),t.innerHTML=Q(e),t},de=()=>{let e=Y.querySelector(`.profile-form`);j(J,Y),A(e,J)},fe=e=>{if(!M(e,J))return;let t={name:e.elements.name.value.trim(),avatar:e.elements.avatar.value.trim()};X?.(t),$()},pe=()=>{Y.addEventListener(`click`,e=>{if(e.target.closest(`[data-profile-close]`)){$();return}e.target.closest(`[data-profile-logout]`)&&(Z?.(),$())}),Y.addEventListener(`submit`,e=>{e.target.classList.contains(`profile-form`)&&(e.preventDefault(),fe(e.target))})},me=({user:e,onSave:t,onLogout:n,onBeforeOpen:r}={})=>{e&&(r?.(),$(),X=t,Z=n,Y=ue(e),document.body.append(Y),document.body.classList.add(`modal-lock`),pe(),de(),Y.querySelector(`input[name='name']`).focus())},$=()=>{Y&&(Y.remove(),Y=null,X=null,Z=null,document.body.classList.remove(`modal-lock`))}})),ge,_e=e((()=>{ge=(e,t)=>{e.addEventListener(`click`,()=>{let n=t.classList.toggle(`is-open`);e.setAttribute(`aria-expanded`,String(n))}),t.addEventListener(`click`,n=>{n.target.tagName===`A`&&(t.classList.remove(`is-open`),e.setAttribute(`aria-expanded`,`false`))})}}));t((async()=>{re(),ie(),ae(),ce(),le(),he(),_e();var e=`realtypro-user`,t=document.querySelector(`#property-list`),n=document.querySelector(`#empty-state`),r=document.querySelector(`#search-form`),i=document.querySelector(`#show-all`),a=document.querySelector(`.nav-toggle`),o=document.querySelector(`.main-nav`),s=document.querySelector(`#auth-open-button`),c=null,l=[],u=null,d=``,f=[],p=e=>g(t,n,e),h=e=>{t.replaceChildren(),n.hidden=!1,n.textContent=e},v=()=>{try{return JSON.parse(localStorage.getItem(e))}catch(e){return console.warn(`Не удалось прочитать сохранённый профиль.`,e),null}},y=t=>{let n={name:t.name,email:t.email,avatar:t.avatar};u=n,localStorage.setItem(e,JSON.stringify(n)),E(n)},x=()=>{u=null,localStorage.removeItem(e),T()},S=()=>{c=se(c)},C=()=>{S(),q(),$()},w=e=>{c=oe({propertyId:e,properties:l,defaultDescription:d,defaultBenefits:f,onBeforeOpen:()=>{q(),$(),S()}})};function T(){s.classList.add(`button`,`button-primary`),s.classList.remove(`header-user`),s.textContent=`Войти`,s.setAttribute(`aria-label`,`Войти`)}function E(e){s.classList.remove(`button`,`button-primary`),s.classList.add(`header-user`),s.innerHTML=`<img src="${e.avatar}" alt="${e.name}"><span>${e.name}</span>`,s.setAttribute(`aria-label`,`Открыть профиль ${e.name}`)}var D=({mode:e,user:t})=>e===`register`?te(t):m(t),O=()=>{me({user:u,onSave:e=>{ne({...u,...e}).then(y)},onLogout:x,onBeforeOpen:C})};(()=>{let e=v();if(e?.name&&e?.email&&e?.avatar){u=e,E(u);return}T()})(),await(async()=>{h(`Загружаем актуальные предложения...`);try{let e=await ee();l=e.properties||[],d=e.defaultDescription||``,f=e.defaultBenefits||[],p(l)}catch(e){console.error(`Не удалось получить данные с dummyjson.com.`,e),h(`Не удалось загрузить данные каталога. Проверьте подключение к dummyjson.com.`);return}b({formElement:r,showAllButton:i,properties:l,renderItems:p})})(),_(t,w),ge(a,o),s.addEventListener(`click`,()=>{if(u){O();return}K({isLoginMode:!0,onLogin:y,onSubmit:D,onBeforeOpen:S})}),document.addEventListener(`click`,e=>{e.target.closest(`[data-property-modal-close]`)&&S()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&C()})}))();