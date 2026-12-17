# Module pattern

A module is one array entry in `admin_modules()`:
```php
'awards' => [
  'table' => 'about_awards', 'page' => 'awards', 'group' => 'about',
  'title' => 'Awards & Honours', 'singular' => 'award', 'site' => 'pages/about.php',
  'intro' => 'Awards listed on the About page.',
  'order' => 'sort_order, id', 'label_field' => 'title',
  'columns' => ['year_label' => 'Year', 'title' => 'Award'],
  'search'  => ['year_label', 'title'],
  'fields'  => [
    'year_label' => ['type' => 'text', 'label' => 'Year', 'required' => true, 'max' => 40, 'width' => 'third'],
    'title'      => ['type' => 'text', 'label' => 'Award', 'required' => true, 'max' => 255],
  ],
],
```
Field types: `text, textarea, url, number, select, toggle, image`; options `required, max, placeholder, width, format`.
Each module gets four tiny pages: `<page>.php` (list), `<page>-edit.php` (create when no id), `<page>-delete.php` (POST), `<page>-reorder.php` (POST). Optional `filter` orders within a group (e.g. per team category); `sortable => false` turns dragging off.
Add the table to the SQL file with sample rows, add the module, add the sidebar group, create the four pages, test create, edit, reorder, delete, search.
**Display order is not a field.** Drag handles on the list page post the new order.
