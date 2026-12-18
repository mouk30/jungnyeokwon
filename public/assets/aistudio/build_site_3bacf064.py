#!/usr/bin/env python3
"""Build the complete static magazine. Optional: SITE_ORIGIN=https://real-domain."""
from pathlib import Path
from html import escape
import json
import os
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'site'
OUT.mkdir(exist_ok=True)

def load(name):
    return json.loads((ROOT / 'content' / name).read_text(encoding='utf-8'))

articles = load('articles.json')
products = load('products.json')
sources = load('sources.json')
assets = load('assets.json')
source_map = {s['id']: s for s in sources}
article_map = {a['slug']: a for a in articles}
categories = ['전체', '움직임', '식사와 영양', '수면과 회복', '생활과 안전']
origin = os.environ.get('SITE_ORIGIN', '').rstrip('/')
if origin:
    parsed = urlparse(origin)
    if parsed.scheme not in ('http', 'https') or not parsed.netloc or parsed.path or parsed.query or parsed.fragment:
        raise ValueError('SITE_ORIGIN must be a real http(s) origin without a path, query or fragment')

E = lambda value: escape(str(value), quote=True)

def asset(key):
    item = assets[key]
    return item['local'] if (OUT / item['local']).is_file() else item['managed']

def photo(key, css='', eager=False):
    return f'<img src="{E(asset(key))}" alt="{E(assets[key]["alt"])}" width="1536" height="1024" class="{E(css)}" loading="{"eager" if eager else "lazy"}" decoding="async"{" fetchpriority=\"high\"" if eager else ""}>'

search_entries = [{'title':a['title'], 'category':a['category'], 'excerpt':a['excerpt'], 'url':a['slug']+'.html'} for a in articles]
search_entries += [
    {'title':'제품 설명과 주의사항', 'category':'제품정보', 'excerpt':' '.join(p['name'] for p in products), 'url':'products.html'},
    {'title':'정력원의 편집 원칙', 'category':'사이트 안내', 'excerpt':'출처 광고 정보 한계 운영 책임', 'url':'principles.html'},
    {'title':'공식 출처와 확인 범위', 'category':'참고 자료', 'excerpt':'WHO NIA FDA 식약처 의약품안전나라', 'url':'sources.html'}
]
search_json = json.dumps(search_entries, ensure_ascii=False).replace('</', '<\\/')


def nav(active, mobile=False):
    links = [('index.html#journal','매거진','magazine'), ('index.html#habits','건강습관','habits'), ('products.html','제품정보','products'), ('principles.html','편집원칙','principles')]
    return ''.join(f'<a href="{url}"{(" aria-current=\"page\"" if key == active else "")}>{label}</a>' for url,label,key in links)


def shell(file, title, description, body, active='magazine', article=False, noindex=False):
    absolute = origin + ('/' if file == 'index.html' else '/'+file) if origin else ''
    seo = f'<link rel="canonical" href="{E(absolute)}"><meta property="og:url" content="{E(absolute)}">' if absolute else ''
    if origin and (OUT / assets['walk']['local']).is_file():
        image_url = origin + '/' + assets['walk']['local']
        seo += f'<meta property="og:image" content="{E(image_url)}"><meta name="twitter:image" content="{E(image_url)}">'
    robots = 'noindex,follow' if noindex else 'index,follow,max-image-preview:large'
    data = {'@context':'https://schema.org','@type':'Article' if article else 'WebPage','name':title,'description':description,'inLanguage':'ko-KR'}
    if article:
        data['headline'] = title.split(' | ')[0]
    if absolute:
        data['url'] = absolute
    structured = json.dumps(data, ensure_ascii=False).replace('</','<\\/')
    html = f'''<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(description)}">
<meta name="robots" content="{robots}"><meta name="theme-color" content="#3d4c31">
<meta property="og:site_name" content="정력원 | 남성활력건강 매거진"><meta property="og:type" content="{'article' if article else 'website'}">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(description)}"><meta property="og:locale" content="ko_KR">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{E(title)}"><meta name="twitter:description" content="{E(description)}">
{seo}<link rel="icon" type="image/png" href="{E(asset('icon'))}">
<link rel="stylesheet" href="assets/site.css"><script src="assets/site.js" defer></script>
<script type="application/ld+json">{structured}</script>
</head>
<body>
<a class="skip" href="#main">본문 바로가기</a>
<header class="site-header"><div class="wrap header-inner">
<a class="brand" href="index.html" aria-label="정력원 매거진 홈"><span class="brand-mark">정력원</span><span class="brand-copy">THE VITALITY<br>JOURNAL</span></a>
<nav class="desktop-nav" aria-label="주요 메뉴">{nav(active)}</nav>
<button class="icon-button js-only" type="button" data-search-open aria-label="매거진 검색"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="1.6"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="1.6"/></svg></button>
<button class="icon-button menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="mobile-nav">메뉴</button></div>
<nav class="mobile-nav" id="mobile-nav" data-mobile-nav hidden aria-label="모바일 메뉴">{nav(active, True)}</nav></header>
<main id="main">{body}</main>
<footer class="site-footer"><div class="wrap"><div class="footer-top"><div><a class="footer-brand" href="index.html">정력원</a><p>중장년의 일상을 위한 남성활력건강 매거진.<br>건강정보와 제품 확인사항을 판매 유도 없이 정리합니다.</p></div><nav class="footer-nav" aria-label="사이트 안내"><a href="principles.html">편집 원칙 · 운영 안내</a><a href="sources.html">공식 출처</a><a href="products.html">제품 주의사항</a></nav></div><div class="footer-bottom"><span>JUNGNYEOKWON · THE VITALITY JOURNAL</span><span>일반 건강정보 제공 · 개인별 진단과 처방을 대신하지 않습니다.</span></div></div></footer>
<dialog class="dialog" id="search-dialog" aria-labelledby="search-title"><div class="dialog-head"><h2 id="search-title">어떤 정보가 궁금하신가요?</h2><button type="button" class="icon-button" data-search-close aria-label="검색 닫기">×</button></div><label for="journal-search" class="search-label">기사 제목, 주제 또는 제품명을 입력하세요.</label><input class="search-input" id="journal-search" type="search" placeholder="예: 걷기, 수면, 비닉스" autocomplete="off"><p class="search-status" data-search-status role="status" aria-live="polite"></p><div class="search-results" data-search-results></div></dialog>
<script id="search-data" type="application/json">{search_json}</script>
<noscript><div class="wrap noscript">JavaScript 없이도 기사와 제품 안내를 읽을 수 있습니다. 탐색은 본문 링크와 하단 메뉴를 이용하세요.</div></noscript>
</body></html>'''
    (OUT / file).write_text(html, encoding='utf-8')


def feature(a):
    url = a['slug']+'.html'
    return f'''<article class="story-feature"><a class="image-link" href="{url}">{photo(a['imageKey'])}</a><div class="story-meta"><span>{E(a['category'])}</span><span>{E(a['readTime'])}분 읽기</span></div><h3><a href="{url}">{E(a['title'])}</a></h3><p>{E(a['excerpt'])}</p><a class="text-link" href="{url}">이야기 읽기 &nbsp; ↗</a></article>'''


def row(a, i):
    return f'''<article class="story-row" data-story-category="{E(a['category'])}"><span class="row-number">{i:02d}</span><span class="row-category">{E(a['category'])}</span><div><h3><a href="{a['slug']}.html">{E(a['title'])}</a></h3><p>{E(a['excerpt'])}</p></div><a class="row-arrow" href="{a['slug']}.html" aria-label="{E(a['title'])} 읽기">↗</a></article>'''


def source_mini(sid):
    s = source_map[sid]
    return f'<div class="source-mini"><a href="{E(s["url"])}" target="_blank" rel="noopener noreferrer">{E(s["org"])} · {E(s["title"])} ↗</a><span class="source-date">자료 날짜: {E(s["date"])}</span><p>{E(s["scope"])}</p></div>'


home = f'''<div class="wrap"><div class="intro-rule"><span>MEN’S WELLNESS · EVERYDAY BALANCE</span><span>중장년을 위한 생활건강 기록</span></div><section class="hero" aria-labelledby="hero-title"><div class="hero-copy"><span class="eyebrow">A HEALTHIER RHYTHM, AT YOUR PACE</span><h1 id="hero-title">나이보다,<br><em>오늘의 리듬.</em></h1><p>잘 먹고, 가볍게 움직이고, 충분히 쉬는 일.<br>중장년의 건강은 매일의 작은 선택에서 시작됩니다.<br>내 생활에 맞는 건강정보를 차분히 읽어보세요.</p><a class="arrow-link" href="#journal">매거진 둘러보기 <span aria-hidden="true">↗</span></a></div><figure class="hero-photo">{photo('walk', eager=True)}<div class="photo-tag">무리하지 않는 걸음이<br>나만의 일상을 만듭니다.</div><figcaption><span>THE ART OF EVERYDAY BALANCE</span><span>AI 생성 편집 이미지</span></figcaption></figure></section>
<section class="section" aria-labelledby="picks-title"><div class="section-heading"><div><span class="section-number">01 / EDITOR’S SELECTION</span><h2 id="picks-title">오늘, 먼저 읽을 이야기</h2></div><p>식사와 움직임, 회복의 순서를 다시 살펴봅니다.</p></div><div class="story-feature-grid">{feature(article_map['balanced-meal'])}{feature(article_map['walking'])}{feature(article_map['sleep-rhythm'])}</div></section></div>
<section class="habit-band" id="habits" aria-labelledby="habit-title"><div class="wrap habit-layout"><div><span class="eyebrow">SMALL STEPS, EVERY DAY</span><h2 id="habit-title">작게 시작하는<br>오늘의 건강습관</h2><p>한 번에 바꾸지 않아도 괜찮습니다.<br>내 생활에 맞는 한 가지부터 살펴보세요.</p></div><div class="habit-choices"><label class="habit-choice"><span class="num">01</span><input type="checkbox" data-habit><b>가볍게 움직이기</b><small>내 몸에 편안한 속도로<br>잠깐의 산책을 해보세요.</small></label><label class="habit-choice"><span class="num">02</span><input type="checkbox" data-habit><b>한 끼 들여다보기</b><small>오늘 먹은 식사에<br>채소와 단백질이 있었나요?</small></label><label class="habit-choice"><span class="num">03</span><input type="checkbox" data-habit><b>회복 시간 남기기</b><small>잠들기 전 여유를 두고<br>내일 기상 시간을 정해보세요.</small></label><p class="habit-note" data-habit-status role="status" aria-live="polite">오늘 해본 일을 가볍게 체크해보세요. 개인 건강정보를 수집하지 않습니다.</p></div></div></section>
<div class="wrap"><section class="section" id="journal" aria-labelledby="journal-title"><div class="section-heading"><div><span class="section-number">02 / THE JOURNAL</span><h2 id="journal-title">내 생활에 맞는 건강 이야기</h2></div><p>중장년의 일상에서 출발한 {len(articles)}편의 생활관리 가이드</p></div><div class="catalog-header"><div class="filter-list js-only" aria-label="기사 주제 선택">{''.join(f'<button class="filter-button" type="button" data-filter="{E(c)}" aria-pressed="{str(i==0).lower()}">{E(c)}</button>' for i,c in enumerate(categories))}</div><span class="count" data-story-count role="status" aria-live="polite">{len(articles)}편의 이야기</span></div><div>{''.join(row(a,i) for i,a in enumerate(articles,1))}</div></section>
<section class="section safety-section" aria-labelledby="product-title"><div><span class="section-number">03 / PRODUCT INFORMATION</span><h2 id="product-title">제품명보다 먼저,<br>확인할 정보.</h2><p class="lead">제품의 설명과 주의사항은 건강 기사와 별도로 안내합니다. 광고 표현 대신 실제 표시와 공식 자료를 확인하는 순서를 담았습니다.</p></div><div class="safety-panel"><h3>안전한 판단을 위한 확인 순서</h3><ol class="safety-steps"><li><span>01</span><span>정확한 제품명과 제조업체를 확인합니다.</span></li><li><span>02</span><span>성분·분류·허가사항을 공식 자료와 대조합니다.</span></li><li><span>03</span><span>복용약과 건강 상태를 의사·약사에게 알립니다.</span></li></ol><a href="products.html" class="arrow-link">제품 설명 · 주의사항 읽기 <span aria-hidden="true">↗</span></a></div></section><aside class="note-bar"><strong>정보 이용 안내</strong><p>이 매거진은 일반 건강정보를 제공합니다. 음식·영양제·생활습관이 특정 질환을 치료하거나 효과를 보장한다고 안내하지 않습니다. 증상이 지속되거나 제품 사용을 결정해야 할 때는 의사 또는 약사와 상담하세요. <a class="text-link" href="principles.html">편집 원칙 보기 ↗</a></p></aside></div>'''
shell('index.html','정력원 | 남성활력건강 매거진','중장년 남성의 식사·움직임·수면과 회복을 위한 생활건강 매거진. 공식 출처를 바탕으로 건강정보와 제품 설명·주의사항을 판매 유도 없이 안내합니다.',home)

for a in articles:
    headings = [(f'part-{i}',s['heading']) for i,s in enumerate(a['sections'],1)]
    toc = ''.join(f'<a href="#{key}">{E(label)}</a>' for key,label in headings)
    sections_html = ''.join(f'<section id="part-{i}"><h2>{E(s["heading"])}</h2>'+''.join(f'<p>{E(p)}</p>' for p in s['paragraphs'])+'</section>' for i,s in enumerate(a['sections'],1))
    related = [r for r in articles if r['category'] == a['category'] and r['slug'] != a['slug']]
    related += [r for r in articles if r['slug'] != a['slug'] and r not in related]
    related_html = ''.join(f'<a href="{r["slug"]}.html"><small>{E(r["category"])}</small>{E(r["title"])} &nbsp; ↗</a>' for r in related[:2])
    body = f'''<div class="wrap"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">홈</a><span>/</span><a href="index.html#journal">매거진</a><span>/ {E(a['category'])}</span></nav><header class="article-head"><span class="eyebrow">THE JOURNAL / {E(a['category'])}</span><h1>{E(a['title'])}</h1><p class="lead">{E(a['lead'])}</p><div class="article-byline"><span>생활관리 가이드</span><span>{E(a['readTime'])}분 읽기</span><span>자료 확인 2026.12.18</span><span>전문 의료인 검토 미실시</span></div></header><figure class="article-cover">{photo(a['imageKey'], eager=True)}<figcaption>AI 생성 편집 이미지 · 실제 체험이나 의료 효과의 증거가 아닙니다.</figcaption></figure><div class="article-layout"><nav class="article-toc" aria-label="기사 목차"><h2>이 글의 순서</h2>{toc}<a href="#practice">작은 실천</a><a href="#caution">주의사항</a><a href="#references">참고 자료</a></nav><article class="article-body"><div class="summary-box"><h2>먼저 알아둘 점</h2><ul>{''.join(f'<li>{E(x)}</li>' for x in a['summary'])}</ul></div>{sections_html}<section class="practice" id="practice"><h2>생활에 적용하는 작은 실천</h2><ul>{''.join(f'<li>{E(x)}</li>' for x in a['practice'])}</ul><p class="muted" style="font-size:13px">실천 항목은 편집상의 예시입니다. 개인별 의료 지시가 아닙니다.</p></section><aside class="warning-box" id="caution"><h2>주의할 점과 상담이 필요한 때</h2><p>{E(a['caution'])}</p></aside><section class="article-sources" id="references"><h2>공식 출처와 적용 범위</h2>{''.join(source_mini(sid) for sid in a['sources'])}<p class="muted" style="font-size:13px">이 글은 원출처의 일반 정보를 한국어로 재구성했습니다. 의료인의 개인별 진단과 처방을 대신하지 않습니다.</p></section></article></div><section class="related"><h2>함께 읽을 이야기</h2><div class="related-links">{related_html}</div></section></div>'''
    shell(a['slug']+'.html',a['title']+' | 정력원 매거진',a['excerpt']+' 중장년의 생활관리 방법과 주의사항, 공식 출처를 함께 안내합니다.',body,article=True)

product_details = ''.join(f'''<details class="product-item" data-product="{E(p['name']+' '+p['group'])}"><summary><small>{E(p['group'])}</small><strong>{E(p['name'])}</strong><span class="plus" aria-hidden="true">+</span></summary><div class="product-detail"><p><span class="eyebrow">{E(p['label'])}</span><br>{E(p['description'])}</p><dl><dt>확인할 정보</dt><dd>{E(p['check'])}</dd><dt>주의사항</dt><dd>{E(p['caution'])}</dd></dl></div></details>''' for p in products)
body = f'''<div class="wrap"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">홈</a><span>/ 제품정보</span></nav><header class="page-heading"><span class="eyebrow">PRODUCT INFORMATION · NOT A SALES PAGE</span><h1>제품 설명과<br>주의사항을 읽는 기준</h1><p>첨부 자료에 등장하는 제품 명칭을 정리했습니다. 판매를 권하거나 효능을 비교하지 않고, 사용 전에 확인할 정보를 안내합니다.</p></header><div class="product-intro"><div><h2>이 페이지에서 다루는 정보</h2><p>제품명과 자료의 범위, 실물 표시에서 확인할 항목, 일반적인 안전 주의입니다. 가격·할인·판매처·구매 링크는 제공하지 않습니다.</p></div><div><h2>광고 자료와 공식 정보의 차이</h2><p>제공된 자료는 제품 광고 이미지입니다. 원본 설명서와 개별 국내 허가정보가 제공되지 않아 성분·함량·복용법을 확정해 적지 않았습니다. 광고 속 숫자와 효과 문구도 제외했습니다.</p></div></div><aside class="warning-box"><h2>복용약이 있다면 먼저 상담하세요</h2><p>성기능 관련 의약품 성분은 질산염 계열 약물과 상호작용해 혈압을 위험하게 낮출 수 있습니다. 이 경고는 특정 첨부 제품의 성분을 확정한 것이 아닙니다. 현재 복용약과 제품 실물 정보를 의사·약사에게 보여주세요.</p><p style="margin-top:12px"><a class="text-link" href="{E(source_map['fda-alert']['url'])}" target="_blank" rel="noopener noreferrer">FDA의 미표시 성분 안전 공지 읽기 ↗</a></p></aside><div class="product-search js-only"><label for="product-search">제품명으로 찾기</label><input id="product-search" type="search" placeholder="예: 비닉스, ICOS, 프로코밀" autocomplete="off"><span class="count" data-product-status role="status" aria-live="polite">{len(products)}개 항목</span></div><section aria-label="첨부 제품 안내">{product_details}<p class="empty" data-product-empty hidden>일치하는 항목이 없습니다. 한글 또는 영문 제품명을 다시 입력해보세요.</p></section><section class="section"><div class="section-heading"><div><span class="section-number">CHECK THE ORIGINAL LABEL</span><h2>사용 전에 확인할 네 가지</h2></div></div><ol class="safety-steps"><li><span>01</span><span>실물 제품의 정확한 명칭과 제조업체를 확인합니다.</span></li><li><span>02</span><span>국내 의약품이라면 의약품안전나라의 동일 제품 정보를 확인합니다.</span></li><li><span>03</span><span>공식 설명서에서 용도·금기·상호작용·부작용을 확인합니다.</span></li><li><span>04</span><span>기저질환과 복용 중인 약을 알리고 의사·약사와 상담합니다.</span></li></ol><a class="arrow-link" href="https://nedrug.mfds.go.kr/" target="_blank" rel="noopener noreferrer">식약처 의약품안전나라 <span aria-hidden="true">↗</span></a><p class="muted" style="font-size:13px;margin-top:20px">묶음 할인·패키지 자료는 개별 구성품을 검증할 수 없어 별도 상품 정보로 게시하지 않습니다. 제품명만으로 정품·허가·안전성을 보증하지 않습니다.</p></section></div>'''
shell('products.html','제품 설명과 주의사항 | 정력원 매거진','첨부 제품의 명칭과 표시 확인사항, 일반 안전 주의사항을 안내합니다. 성분·허가·복용법이 확인되지 않은 정보와 판매·구매 유도는 제외합니다.',body,active='products')

principle_sections = [
    ('중장년의 생활에서 출발합니다','이 매거진은 정력원이라는 브랜드명을 사용하는 건강정보 사이트입니다. 음식·움직임·수면·생활과 안전을 중심으로 구성했습니다. 특정 제품 사용이나 성기능 결과로 일상의 건강을 설명하지 않습니다.','파워맨 베스트의 남성건강케어는 독자가 궁금해하는 주제 범위를 파악하는 참고자료로만 사용했습니다. 제목·본문·구성과 디자인은 새롭게 제작했습니다.'),
    ('건강정보와 제품 안내를 분리합니다','건강 기사는 일반적인 생활관리 정보를 다룹니다. 첨부 제품은 별도의 제품정보 페이지에서 자료의 범위와 확인사항, 주의사항만 설명합니다. 제품 광고 이미지와 판매 링크, 가격·할인·후기·평점은 게시하지 않습니다.','이 제작본에는 제휴·구매 링크가 없습니다. 브랜드 명칭을 사용하는 사이트를 독립적인 의료기관이나 의약품 허가기관처럼 표현하지 않습니다. 운영자의 판매 이해관계가 있는 경우 공개 전에 별도로 고지해야 합니다.'),
    ('원출처와 적용 범위를 함께 읽습니다','WHO·NIA·FDA·식약처 등 직접 열어 확인한 공식 자료를 출처로 연결했습니다. 국가·대상·자료의 범위를 구분하고, 성분에 관한 일반 정보와 첨부 제품 자체의 검증을 혼동하지 않습니다.','자료 확인일은 2026년 12월 18일입니다. 전문가 검토일이나 임상 검증일이 아닙니다. 기사별 참고 자료에는 원문과 자료 날짜, 적용 범위를 표시했습니다.'),
    ('확인하지 않은 정보를 만들지 않습니다','첨부 제품의 원본 설명서와 개별 국내 허가자료가 제공되지 않았습니다. 성분·함량·효능·복용법·정품 여부를 확정한 정보는 게시하지 않았습니다. 전문 의료인의 검토도 실시하지 않았습니다.','저자·의료인·검토자의 이름과 자격, 체험담·시험 결과를 임의로 만들지 않습니다. 의료인이 개인의 건강 상태를 직접 평가해야 하는 문제를 온라인 기사로 대신 판단하지 않습니다.'),
    ('운영 책임과 정보 수정','운영 주체와 연락처는 제공받지 않았습니다. 공개 운영 전 운영자명·연락 경로·수정 요청 방법을 등록해야 합니다. 현재 문의 폼이나 개인정보를 전송하는 기능은 제공하지 않습니다.','기사 검색과 생활습관 체크는 현재 브라우저 화면에서만 작동합니다. 사이트 자체 코드는 입력 내용이나 체크 결과를 서버로 전송하거나 저장하지 않습니다. 호스팅 서비스의 로그·분석 정책은 운영자가 별도로 확인해야 합니다.'),
    ('시각 자료와 의료정보의 한계','산책·식사·침실 이미지는 AI로 제작한 편집 이미지입니다. 실제 제품 사진, 사용 후기, 의료 효과의 증거로 사용하지 않습니다. 첨부 광고 이미지는 새 사이트 자산에 포함하지 않았습니다.','지속되는 증상, 약물 사용 결정, 개인별 식사·운동 제한이 필요한 경우에는 의사나 약사와 상담하세요. 심각하거나 급격한 이상 증상이 있으면 지역의 응급 의료서비스를 이용하세요.')
]
body = '''<div class="wrap"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">홈</a><span>/ 편집원칙</span></nav><header class="page-heading"><span class="eyebrow">OUR EDITORIAL PRINCIPLES</span><h1>정보는 차분하게,<br>근거는 분명하게.</h1><p>무엇을 담고 무엇을 제외했는지, 이 매거진의 편집 기준과 정보의 한계를 공개합니다.</p></header><div class="prose-layout"><nav class="article-toc" aria-label="편집원칙 목차"><h2>편집 기준</h2>'''+''.join(f'<a href="#principle-{i}">{E(s[0])}</a>' for i,s in enumerate(principle_sections,1))+'''</nav><div class="prose">'''+''.join(f'<section id="principle-{i}"><h2>{E(s[0])}</h2><p>{E(s[1])}</p><p>{E(s[2])}</p></section>' for i,s in enumerate(principle_sections,1))+'''</div></div></div>'''
shell('principles.html','편집 원칙과 운영 안내 | 정력원 매거진','정력원 건강정보 매거진의 출처 기준, 광고 제외 원칙, 제품정보 확인 범위와 운영 전 등록이 필요한 책임 정보를 공개합니다.',body,active='principles')

body = '''<div class="wrap"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">홈</a><span>/ 공식 출처</span></nav><header class="page-heading"><span class="eyebrow">SOURCES & SCOPE</span><h1>건강정보의 출처를<br>직접 확인하세요.</h1><p>2026년 12월 18일 직접 확인한 공식 자료입니다. 각 자료의 대상과 관할, 적용 범위를 함께 안내합니다.</p></header><div class="prose-layout"><div><span class="eyebrow">PRIMARY REFERENCES</span><p class="muted" style="font-size:13px">기관의 원문은 새 창에서 열립니다.<br>국외 자료는 한국 제품의 허가 근거가 아닙니다.</p></div><div>'''+''.join(f'<section class="source-block"><span class="eyebrow">{E(s["org"])}</span><h2><a href="{E(s["url"])}" target="_blank" rel="noopener noreferrer">{E(s["title"])} ↗</a></h2><span class="source-date">자료 날짜: {E(s["date"])}</span><p>{E(s["scope"])}</p></section>' for s in sources)+'''<aside class="warning-box"><h3>첨부 자료의 위치</h3><p>사용자가 제공한 정력원 광고 이미지는 제품명과 확인할 정보의 범위를 파악하는 자료입니다. 공식 허가·성분·효과의 증거로 사용하지 않았습니다. 파워맨 베스트의 남성건강케어 페이지는 주제 범위 참고용이며 본문의 의학적 근거는 위 공식 출처입니다.</p></aside></div></div></div>'''
shell('sources.html','공식 출처와 확인 범위 | 정력원 매거진','정력원 매거진 건강정보의 WHO·NIA·FDA·식약처 원문 출처와 자료 날짜, 대상 및 적용 범위를 확인할 수 있습니다.',body,active='principles')

shell('404.html','페이지를 찾을 수 없습니다 | 정력원 매거진','요청한 페이지가 없습니다. 정력원 매거진 홈에서 건강정보와 제품 주의사항을 찾아보세요.','<div class="wrap"><section class="page-heading" style="padding:70px 0 110px"><span class="eyebrow">404 / NOT FOUND</span><h1>찾으시는 페이지가 없습니다.</h1><p>주소를 확인하거나 매거진 홈에서 원하는 정보를 찾아보세요.</p><a class="arrow-link" href="index.html">매거진으로 돌아가기 ↗</a></section></div>',noindex=True)

routes = [{'path':'/','title':'정력원 | 남성활력건강 매거진'}]
routes += [{'path':'/'+a['slug']+'.html','title':a['title']} for a in articles]
routes += [{'path':'/'+filename,'title':title} for filename,title in [('products.html','제품 설명과 주의사항'),('principles.html','편집 원칙과 운영 안내'),('sources.html','공식 출처와 확인 범위')]]
(OUT/'manus-routes.json').write_text(json.dumps({'routes':routes},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
robots = 'User-agent: *\nAllow: /\n'
if origin:
    urls = [origin + r['path'] for r in routes]
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{E(url)}</loc></url>\n' for url in urls)+'</urlset>\n'
    (OUT/'sitemap.xml').write_text(xml,encoding='utf-8')
    robots += 'Sitemap: '+origin+'/sitemap.xml\n'
else:
    (OUT/'sitemap.xml').unlink(missing_ok=True)
(OUT/'robots.txt').write_text(robots,encoding='utf-8')
print(f'Built {len(routes)} content pages, a 404 page and crawl documents in {OUT}')
print('Canonical origin: '+(origin or 'omitted — set SITE_ORIGIN after selecting a real public domain'))
