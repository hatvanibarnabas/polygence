# Polygence take-home — beszélgetésnapló

## 1. Magyarázd el kicsit jobban a folyamatot.

**Kérés:** Abban a mappában (polygence) nézd meg, és magyarázd el a folyamatot.

### A folyamat

1. Ops seedel egy proposal-t → a mentor kap „emailt” (Dev inbox) Accept / Decline linkekkel.
2. Kattintás → `POST /api/review-student/<uuid>/` → `response.value = "accept" | "reject"`.
3. Follow-up form: accept → match rating; reject → decline reasons.
4. Form → `PATCH` menti a follow-upot ugyanarra a `response` JSON-re.

### A hiba

1. Accept → `value: "accept"`.
2. Decline link megnyitása.
3. POST: „Response already recorded” (helyes).
4. Frontend mégis mutatta a decline formot (URL alapján, nem DB alapján).
5. PATCH elfogadta a reason-t (csak azt nézte, van-e már `reason`, nem hogy reject-e).

Eredmény:

```json
{ "value": "accept", "reason": { "no_good_fit": true } }
```

---

## 2. Egész folyamat összefoglaló

**Kérés:** Magyarázd el az egész folyamatot: hogyan működik, generálj egy képet.

### Mi ez?

Mentor↔diák matching szelet. Accept/Decline után follow-up (rating / decline reasons). Minden a `StudentProposal.response` JSON-ben.

### Flow

1. **POST** — döntés (`value`). Második döntés nem engedett.
2. **PATCH** — follow-up (`reason` / `match_rating`).
3. Frontend URL-ből tudja: `/accept` vagy `/reject`.

### Probléma

Ops: `accept` + decline `reason` együtt — nem szabadna.

Gyökér ok: frontend URL szerinti form + backend nem ellenőrizte, hogy a reason rejecthez tartozik-e.

---

## 3. Beszélgetés napló generálás

**Kérés:** Kérlek generálj egy beszélgetési naplót és azok a kérések legyenek benne, amit most veled beszélgettem.