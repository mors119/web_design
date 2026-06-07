# web_design

## 실행

```bash
open index.html
# 또는 index.html 파일 더블 클릭
```

## HTML

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>제목</title>
    <link href="" rel="" />
    <script src=""></script>
  </head>
  <body>
    <!-- img - alt -->
    <img src="logo.png" alt="여행사 로고" />
    <!-- input - label -->
    <label for="name">이름</label>
    <input type="text" id="name" />

    <!-- h1 한 개만 그리고 뎁스 순서 지키기 (1 > 2 > 3) -->
    <h1>여행사</h1>
    <h2>회사소개</h2>
    <h2>공지사항</h2>

    <!-- 버튼과 링크 구분 -->
    <a href="#">회사소개</a>
    <button>닫기</button>

    <!-- 테이블 -->
    <table>
      <tr>
        <th>상품명</th>
        <th>가격</th>
      </tr>
    </table>

    <!-- 예시 -->
    <header>
      <h1>
        <a href="#">
          <img src="images/logo.png" alt="여행사 로고" />
        </a>
      </h1>
    </header>
    <nav>
      <ul>
        <li><a href="#">회사소개</a></li>
        <li><a href="#">여행지</a></li>
        <li><a href="#">투어</a></li>
        <li><a href="#">커뮤니티</a></li>
      </ul>
    </nav>
    <main>
      <section></section>
    </main>
    <div class="popup">
      <h2>공지사항</h2>
      <p>공지사항 내용</p>
      <button type="button" class="close">닫기</button>
    </div>
    <footer></footer>
  </body>
</html>
```

## CSS

#### 필수 적용 스타일

```css
@charset "utf-8";

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
li {
  list-style: none;
}
a {
  text-decoration: none;
  color: inherit; /* 부모 속성값 사용 */
}
```

#### 옵션 스타일

```css
/* 옵션 */
:root {
  --main-color: #ffcd49;
  --sub-color: #1186ce;
}

img {
  vertical-align: top;
  max-width: 100%;
}
button {
  cursor: pointer;
}
```

## Javascript

```js
document.addEventListener('DOMContentLoaded', () => {
  // 클릭
  button.addEventListener('click', () => {
    console.log('클릭');
  });

  // 마우스 올림
  menu.addEventListener('mouseenter', () => {});

  // 마우스 나감
  menu.addEventListener('mouseleave', () => {});

  // 추가
  popup.classList.add('active');

  // 제거
  popup.classList.remove('active');

  // 토글
  popup.classList.toggle('active');

  // 확인
  popup.classList.contains('active');

  // 슬라이드
  let current = 0;

  setInterval(() => {
    // 반복
    current++;
    if (current >= 3) {
      current = 0;
    }
  }, 3000);
});
```
