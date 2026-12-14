# Meter

Labelled 6px bars on a `track`, filled with `accent`. For flavour profiles and any 0–100 attribute set.

- Square ends. One-word labels, 70px label column.

Plain HTML (`width` is the value):
```html
<div class="rv-meter" role="list">
  <div class="rv-meter__row" role="listitem"><span>Sweet</span><div class="rv-meter__track" role="meter" aria-label="Sweet" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"><div class="rv-meter__fill" style="width: 60%"></div></div></div>
</div>
```
