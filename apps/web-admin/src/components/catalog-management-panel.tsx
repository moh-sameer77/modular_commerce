'use client';

import { startTransition, useMemo, useState } from 'react';
import type { FormEvent } from 'react';

import { useRouter } from 'next/navigation';

import {
  Alert,
  Box,
  Divider,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import AddBusinessRounded from '@mui/icons-material/AddBusinessRounded';
import Inventory2Rounded from '@mui/icons-material/Inventory2Rounded';
import LocalOfferRounded from '@mui/icons-material/LocalOfferRounded';

import { getClientText } from '@modular-commerce/config';
import { formatCurrency } from '@modular-commerce/shared-utils';
import type { AppLocale } from '@modular-commerce/types';
import { Badge, Button, Card, SectionHeading } from '@modular-commerce/ui';

import type { AdminCatalogCategory, AdminCatalogProduct, StoreConfigurationResponse } from '@/lib/api';
import { getApiBaseUrl } from '@/lib/api';

type CatalogManagementPanelProps = {
  categories: AdminCatalogCategory[];
  currencyCode: string;
  locale: AppLocale;
  products: AdminCatalogProduct[];
  storeConfig: StoreConfigurationResponse;
};

type ProductFormState = {
  basePrice: string;
  categoryId: string;
  compareAtPrice: string;
  descriptionAr: string;
  descriptionEn: string;
  imageUrl: string;
  lowStockThreshold: string;
  nameAr: string;
  nameEn: string;
  shortDescriptionAr: string;
  shortDescriptionEn: string;
  sku: string;
  slug: string;
  status: 'DRAFT' | 'PUBLISHED';
  stockQuantity: string;
  visibility: 'HIDDEN' | 'PUBLIC';
};

export function CatalogManagementPanel({ categories, currencyCode, locale, products, storeConfig }: CatalogManagementPanelProps) {
  const labels = {
    active: getClientText(storeConfig.content, 'catalog.active', locale),
    catalogTitle: getClientText(storeConfig.content, 'catalog.title', locale),
    categoryDescriptionAr: getClientText(storeConfig.content, 'catalog.categoryDescriptionAr', locale),
    categoryDescriptionEn: getClientText(storeConfig.content, 'catalog.categoryDescriptionEn', locale),
    categoryNameAr: getClientText(storeConfig.content, 'catalog.categoryNameAr', locale),
    categoryNameEn: getClientText(storeConfig.content, 'catalog.categoryNameEn', locale),
    categorySectionBody: getClientText(storeConfig.content, 'catalog.categoryBody', locale),
    categorySectionTitle: getClientText(storeConfig.content, 'catalog.categories', locale),
    compareAtPrice: getClientText(storeConfig.content, 'catalog.compareAtPrice', locale),
    createCategory: getClientText(storeConfig.content, 'catalog.createCategory', locale),
    createProduct: getClientText(storeConfig.content, 'catalog.createProduct', locale),
    draft: getClientText(storeConfig.content, 'catalog.draft', locale),
    filter: getClientText(storeConfig.content, 'catalog.filter', locale),
    hidden: getClientText(storeConfig.content, 'catalog.hidden', locale),
    imageUrl: getClientText(storeConfig.content, 'catalog.imageUrl', locale),
    linkedProducts: getClientText(storeConfig.content, 'catalog.linkedProducts', locale),
    lowStockThreshold: getClientText(storeConfig.content, 'catalog.lowStockThreshold', locale),
    noCategories: getClientText(storeConfig.content, 'catalog.noCategories', locale),
    price: getClientText(storeConfig.content, 'catalog.price', locale),
    productDescriptionAr: getClientText(storeConfig.content, 'catalog.productDescriptionAr', locale),
    productDescriptionEn: getClientText(storeConfig.content, 'catalog.productDescriptionEn', locale),
    productNameAr: getClientText(storeConfig.content, 'catalog.productNameAr', locale),
    productNameEn: getClientText(storeConfig.content, 'catalog.productNameEn', locale),
    productSearch: getClientText(storeConfig.content, 'catalog.productSearch', locale),
    productSectionBody: getClientText(storeConfig.content, 'catalog.productsBody', locale),
    productSectionTitle: getClientText(storeConfig.content, 'catalog.products', locale),
    publish: getClientText(storeConfig.content, 'catalog.publish', locale),
    published: getClientText(storeConfig.content, 'catalog.published', locale),
    searchCategories: getClientText(storeConfig.content, 'catalog.searchCategories', locale),
    selectCategory: getClientText(storeConfig.content, 'catalog.selectCategory', locale),
    shortDescriptionAr: getClientText(storeConfig.content, 'catalog.shortDescriptionAr', locale),
    shortDescriptionEn: getClientText(storeConfig.content, 'catalog.shortDescriptionEn', locale),
    slug: getClientText(storeConfig.content, 'catalog.slug', locale),
    sku: getClientText(storeConfig.content, 'catalog.sku', locale),
    sort: getClientText(storeConfig.content, 'catalog.sort', locale),
    status: getClientText(storeConfig.content, 'catalog.status', locale),
    stockQuantity: getClientText(storeConfig.content, 'catalog.stockQuantity', locale),
    toggleCategory: getClientText(storeConfig.content, 'catalog.toggleCategory', locale),
    toggleVisibility: getClientText(storeConfig.content, 'catalog.toggleVisibility', locale),
    unpublish: getClientText(storeConfig.content, 'catalog.unpublish', locale),
    visibility: getClientText(storeConfig.content, 'catalog.visibility', locale),
    visible: getClientText(storeConfig.content, 'catalog.visible', locale)
  };
  const router = useRouter();
  const apiBaseUrl = getApiBaseUrl();
  const [categoryQuery, setCategoryQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'active' | 'all' | 'hidden'>('all');
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [categoryError, setCategoryError] = useState<string | null>(null);
  const [productError, setProductError] = useState<string | null>(null);
  const [productQuery, setProductQuery] = useState('');
  const [productFilter, setProductFilter] = useState<'all' | 'draft' | 'published'>('all');
  const [categoryForm, setCategoryForm] = useState({
    descriptionAr: '',
    descriptionEn: '',
    nameAr: '',
    nameEn: '',
    slug: '',
    sortOrder: String(categories.length)
  });
  const [productForm, setProductForm] = useState<ProductFormState>({
    basePrice: '',
    categoryId: categories[0]?.id ?? '',
    compareAtPrice: '',
    descriptionAr: '',
    descriptionEn: '',
    imageUrl: '',
    lowStockThreshold: '0',
    nameAr: '',
    nameEn: '',
    shortDescriptionAr: '',
    shortDescriptionEn: '',
    sku: '',
    slug: '',
    status: 'DRAFT',
    stockQuantity: '0',
    visibility: 'PUBLIC'
  });

  const sortedCategories = useMemo(
    () => [...categories].sort((left, right) => left.sortOrder - right.sortOrder || left.name.en.localeCompare(right.name.en)),
    [categories]
  );
  const sortedProducts = useMemo(
    () => [...products].sort((left, right) => right.createdAt.localeCompare(left.createdAt)),
    [products]
  );
  const filteredCategories = useMemo(
    () => sortedCategories.filter((category) => {
      const matchesQuery =
        category.name.en.toLowerCase().includes(categoryQuery.toLowerCase()) ||
        category.name.ar.toLowerCase().includes(categoryQuery.toLowerCase()) ||
        category.slug.toLowerCase().includes(categoryQuery.toLowerCase());
      const matchesStatus = categoryFilter === 'all' ? true : categoryFilter === 'active' ? category.isActive : !category.isActive;
      return matchesQuery && matchesStatus;
    }),
    [sortedCategories, categoryFilter, categoryQuery]
  );
  const filteredProducts = useMemo(
    () => sortedProducts.filter((product) => {
      const matchesQuery =
        product.name.en.toLowerCase().includes(productQuery.toLowerCase()) ||
        product.name.ar.toLowerCase().includes(productQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(productQuery.toLowerCase());
      const matchesStatus = productFilter === 'all' ? true : productFilter === 'published' ? product.status === 'PUBLISHED' : product.status === 'DRAFT';
      return matchesQuery && matchesStatus;
    }),
    [sortedProducts, productFilter, productQuery]
  );

  async function request(path: string, init: RequestInit) {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      headers: {
        'Content-Type': 'application/json'
      },
      ...init
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }
  }

  async function handleCreateCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCategoryError(null);
    setBusyKey('category:create');
    try {
      await request('/catalog/categories', {
        body: JSON.stringify({
          descriptionAr: categoryForm.descriptionAr,
          descriptionEn: categoryForm.descriptionEn,
          nameAr: categoryForm.nameAr,
          nameEn: categoryForm.nameEn,
          slug: categoryForm.slug,
          sortOrder: Number(categoryForm.sortOrder)
        }),
        method: 'POST'
      });
      setCategoryForm({
        descriptionAr: '',
        descriptionEn: '',
        nameAr: '',
        nameEn: '',
        slug: '',
        sortOrder: String(categories.length + 1)
      });
      startTransition(() => router.refresh());
    } catch (error) {
      setCategoryError(error instanceof Error ? error.message : 'Unable to create category.');
    } finally {
      setBusyKey(null);
    }
  }

  async function handleCreateProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProductError(null);
    setBusyKey('product:create');
    try {
      await request('/catalog/products', {
        body: JSON.stringify({
          basePrice: Number(productForm.basePrice),
          categoryIds: productForm.categoryId ? [productForm.categoryId] : [],
          compareAtPrice: productForm.compareAtPrice ? Number(productForm.compareAtPrice) : undefined,
          descriptionAr: productForm.descriptionAr,
          descriptionEn: productForm.descriptionEn,
          imageUrl: productForm.imageUrl || undefined,
          lowStockThreshold: Number(productForm.lowStockThreshold),
          nameAr: productForm.nameAr,
          nameEn: productForm.nameEn,
          shortDescriptionAr: productForm.shortDescriptionAr,
          shortDescriptionEn: productForm.shortDescriptionEn,
          sku: productForm.sku,
          slug: productForm.slug,
          status: productForm.status,
          stockQuantity: Number(productForm.stockQuantity),
          visibility: productForm.visibility
        }),
        method: 'POST'
      });
      setProductForm({
        basePrice: '',
        categoryId: categories[0]?.id ?? '',
        compareAtPrice: '',
        descriptionAr: '',
        descriptionEn: '',
        imageUrl: '',
        lowStockThreshold: '0',
        nameAr: '',
        nameEn: '',
        shortDescriptionAr: '',
        shortDescriptionEn: '',
        sku: '',
        slug: '',
        status: 'DRAFT',
        stockQuantity: '0',
        visibility: 'PUBLIC'
      });
      startTransition(() => router.refresh());
    } catch (error) {
      setProductError(error instanceof Error ? error.message : 'Unable to create product.');
    } finally {
      setBusyKey(null);
    }
  }

  async function toggleCategory(category: AdminCatalogCategory) {
    setCategoryError(null);
    setBusyKey(`category:${category.id}`);
    try {
      await request(`/catalog/categories/${category.id}`, {
        body: JSON.stringify({ isActive: !category.isActive }),
        method: 'PATCH'
      });
      startTransition(() => router.refresh());
    } catch (error) {
      setCategoryError(error instanceof Error ? error.message : 'Unable to update category.');
    } finally {
      setBusyKey(null);
    }
  }

  async function toggleProductStatus(product: AdminCatalogProduct) {
    setProductError(null);
    setBusyKey(`product:status:${product.id}`);
    try {
      await request(`/catalog/products/${product.id}`, {
        body: JSON.stringify({ status: product.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED' }),
        method: 'PATCH'
      });
      startTransition(() => router.refresh());
    } catch (error) {
      setProductError(error instanceof Error ? error.message : 'Unable to update product status.');
    } finally {
      setBusyKey(null);
    }
  }

  async function toggleProductVisibility(product: AdminCatalogProduct) {
    setProductError(null);
    setBusyKey(`product:visibility:${product.id}`);
    try {
      await request(`/catalog/products/${product.id}`, {
        body: JSON.stringify({ visibility: product.visibility === 'PUBLIC' ? 'HIDDEN' : 'PUBLIC' }),
        method: 'PATCH'
      });
      startTransition(() => router.refresh());
    } catch (error) {
      setProductError(error instanceof Error ? error.message : 'Unable to update product visibility.');
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <Stack spacing={3.5} sx={{ pb: 6 }}>
      <SectionHeading
        body={getClientText(storeConfig.content, 'catalog.body', locale)}
        eyebrow={getClientText(storeConfig.content, 'admin.nav.catalog', locale)}
        title={labels.catalogTitle}
      />

      <Grid container spacing={3}>
        <Grid size={{ lg: 5, xs: 12 }}>
          <Card heading={labels.categorySectionTitle} inset={<Stack alignItems="center" direction="row" spacing={1.25}><AddBusinessRounded color="primary" /><Typography color="text.secondary" variant="body2">{labels.categorySectionBody}</Typography></Stack>}>
            <form onSubmit={(event) => void handleCreateCategory(event)}>
              <Stack spacing={2.25}>
                <Grid container spacing={2}>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.categoryNameEn} onChange={(event) => setCategoryForm((current) => ({ ...current, nameEn: event.target.value }))} value={categoryForm.nameEn} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.categoryNameAr} onChange={(event) => setCategoryForm((current) => ({ ...current, nameAr: event.target.value }))} value={categoryForm.nameAr} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.slug} onChange={(event) => setCategoryForm((current) => ({ ...current, slug: event.target.value }))} value={categoryForm.slug} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.sort} onChange={(event) => setCategoryForm((current) => ({ ...current, sortOrder: event.target.value }))} value={categoryForm.sortOrder} /></Grid>
                  <Grid size={{ xs: 12 }}><TextField fullWidth label={labels.categoryDescriptionEn} multiline onChange={(event) => setCategoryForm((current) => ({ ...current, descriptionEn: event.target.value }))} rows={3} value={categoryForm.descriptionEn} /></Grid>
                  <Grid size={{ xs: 12 }}><TextField fullWidth label={labels.categoryDescriptionAr} multiline onChange={(event) => setCategoryForm((current) => ({ ...current, descriptionAr: event.target.value }))} rows={3} value={categoryForm.descriptionAr} /></Grid>
                </Grid>
                {categoryError ? <Alert severity="error">{categoryError}</Alert> : null}
                <Button disabled={busyKey === 'category:create'} size="lg" type="submit">{busyKey === 'category:create' ? '...' : labels.createCategory}</Button>
              </Stack>
            </form>
          </Card>
        </Grid>

        <Grid size={{ lg: 7, xs: 12 }}>
          <Card heading={`${categories.length} ${labels.categorySectionTitle.toLowerCase?.() ?? 'categories'}`}>
            <Stack direction={{ md: 'row', xs: 'column' }} spacing={2} sx={{ mb: 2.5 }}>
              <TextField fullWidth label={labels.searchCategories} onChange={(event) => setCategoryQuery(event.target.value)} value={categoryQuery} />
              <TextField label={labels.filter} onChange={(event) => setCategoryFilter(event.target.value as 'active' | 'all' | 'hidden')} select sx={{ minWidth: 180 }} value={categoryFilter}>
                <MenuItem value="all">{getClientText(storeConfig.content, 'admin.orders.all', locale)}</MenuItem>
                <MenuItem value="active">{labels.active}</MenuItem>
                <MenuItem value="hidden">{labels.hidden}</MenuItem>
              </TextField>
            </Stack>
            <Stack spacing={1.5}>
              {filteredCategories.map((category) => (
                <Box key={category.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, p: 2.25 }}>
                  <Stack direction={{ md: 'row', xs: 'column' }} justifyContent="space-between" spacing={2}>
                    <Stack spacing={1}>
                      <Stack alignItems="center" direction="row" flexWrap="wrap" spacing={1}><Badge variant={category.isActive ? 'soft' : 'ghost'}>{category.isActive ? labels.active : labels.hidden}</Badge><Badge variant="ghost">{category.slug}</Badge></Stack>
                      <Typography variant="subtitle1">{category.name[locale]}</Typography>
                      <Typography color="text.secondary" variant="body2">{category.description[locale] ?? category.description.en ?? category.description.ar}</Typography>
                    </Stack>
                    <Stack alignItems={{ md: 'flex-end', xs: 'flex-start' }} spacing={1.5}>
                      <Typography color="text.secondary" variant="body2">{category.productCount} {labels.linkedProducts}</Typography>
                      <Button disabled={busyKey === `category:${category.id}`} onClick={() => void toggleCategory(category)} size="sm" variant="secondary">
                        {busyKey === `category:${category.id}` ? '...' : labels.toggleCategory}
                      </Button>
                    </Stack>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ lg: 5, xs: 12 }}>
          <Card heading={labels.productSectionTitle} inset={<Stack alignItems="center" direction="row" spacing={1.25}><Inventory2Rounded color="secondary" /><Typography color="text.secondary" variant="body2">{labels.productSectionBody}</Typography></Stack>}>
            <form onSubmit={(event) => void handleCreateProduct(event)}>
              <Stack spacing={2.25}>
                <Grid container spacing={2}>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.productNameEn} onChange={(event) => setProductForm((current) => ({ ...current, nameEn: event.target.value }))} value={productForm.nameEn} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.productNameAr} onChange={(event) => setProductForm((current) => ({ ...current, nameAr: event.target.value }))} value={productForm.nameAr} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.slug} onChange={(event) => setProductForm((current) => ({ ...current, slug: event.target.value }))} value={productForm.slug} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.sku} onChange={(event) => setProductForm((current) => ({ ...current, sku: event.target.value.toUpperCase() }))} value={productForm.sku} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.price} onChange={(event) => setProductForm((current) => ({ ...current, basePrice: event.target.value }))} value={productForm.basePrice} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.compareAtPrice} onChange={(event) => setProductForm((current) => ({ ...current, compareAtPrice: event.target.value }))} value={productForm.compareAtPrice} /></Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField fullWidth label={labels.selectCategory} onChange={(event) => setProductForm((current) => ({ ...current, categoryId: event.target.value }))} select value={productForm.categoryId}>
                      <MenuItem value="">{labels.selectCategory}</MenuItem>
                      {sortedCategories.map((category) => <MenuItem key={category.id} value={category.id}>{category.name[locale]}</MenuItem>)}
                    </TextField>
                  </Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.stockQuantity} onChange={(event) => setProductForm((current) => ({ ...current, stockQuantity: event.target.value }))} value={productForm.stockQuantity} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}><TextField fullWidth label={labels.lowStockThreshold} onChange={(event) => setProductForm((current) => ({ ...current, lowStockThreshold: event.target.value }))} value={productForm.lowStockThreshold} /></Grid>
                  <Grid size={{ sm: 6, xs: 12 }}>
                    <TextField fullWidth label={labels.status} onChange={(event) => setProductForm((current) => ({ ...current, status: event.target.value as 'DRAFT' | 'PUBLISHED' }))} select value={productForm.status}>
                      <MenuItem value="DRAFT">{labels.draft}</MenuItem>
                      <MenuItem value="PUBLISHED">{labels.published}</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid size={{ sm: 6, xs: 12 }}>
                    <TextField fullWidth label={labels.visibility} onChange={(event) => setProductForm((current) => ({ ...current, visibility: event.target.value as 'HIDDEN' | 'PUBLIC' }))} select value={productForm.visibility}>
                      <MenuItem value="PUBLIC">{labels.visible}</MenuItem>
                      <MenuItem value="HIDDEN">{labels.hidden}</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12 }}><TextField fullWidth label={labels.imageUrl} onChange={(event) => setProductForm((current) => ({ ...current, imageUrl: event.target.value }))} value={productForm.imageUrl} /></Grid>
                  <Grid size={{ xs: 12 }}><TextField fullWidth label={labels.shortDescriptionEn} multiline onChange={(event) => setProductForm((current) => ({ ...current, shortDescriptionEn: event.target.value }))} rows={2} value={productForm.shortDescriptionEn} /></Grid>
                  <Grid size={{ xs: 12 }}><TextField fullWidth label={labels.shortDescriptionAr} multiline onChange={(event) => setProductForm((current) => ({ ...current, shortDescriptionAr: event.target.value }))} rows={2} value={productForm.shortDescriptionAr} /></Grid>
                  <Grid size={{ xs: 12 }}><TextField fullWidth label={labels.productDescriptionEn} multiline onChange={(event) => setProductForm((current) => ({ ...current, descriptionEn: event.target.value }))} rows={3} value={productForm.descriptionEn} /></Grid>
                  <Grid size={{ xs: 12 }}><TextField fullWidth label={labels.productDescriptionAr} multiline onChange={(event) => setProductForm((current) => ({ ...current, descriptionAr: event.target.value }))} rows={3} value={productForm.descriptionAr} /></Grid>
                </Grid>
                {categories.length === 0 ? <Alert severity="warning">{labels.noCategories}</Alert> : null}
                {productError ? <Alert severity="error">{productError}</Alert> : null}
                <Button disabled={categories.length === 0 || busyKey === 'product:create'} size="lg" type="submit">{busyKey === 'product:create' ? '...' : labels.createProduct}</Button>
              </Stack>
            </form>
          </Card>
        </Grid>

        <Grid size={{ lg: 7, xs: 12 }}>
          <Card heading={`${products.length} ${labels.productSectionTitle.toLowerCase?.() ?? 'products'}`}>
            <Stack direction={{ md: 'row', xs: 'column' }} spacing={2} sx={{ mb: 2.5 }}>
              <TextField fullWidth label={labels.productSearch} onChange={(event) => setProductQuery(event.target.value)} value={productQuery} />
              <TextField label={labels.status} onChange={(event) => setProductFilter(event.target.value as 'all' | 'draft' | 'published')} select sx={{ minWidth: 180 }} value={productFilter}>
                <MenuItem value="all">{getClientText(storeConfig.content, 'admin.orders.all', locale)}</MenuItem>
                <MenuItem value="published">{labels.published}</MenuItem>
                <MenuItem value="draft">{labels.draft}</MenuItem>
              </TextField>
            </Stack>
            <Stack spacing={1.5}>
              {filteredProducts.map((product) => (
                <Box key={product.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, p: 2.25 }}>
                  <Stack spacing={2}>
                    <Stack direction={{ md: 'row', xs: 'column' }} justifyContent="space-between" spacing={2}>
                      <Stack spacing={1}>
                        <Stack alignItems="center" direction="row" flexWrap="wrap" spacing={1}><Badge variant={product.status === 'PUBLISHED' ? 'soft' : 'ghost'}>{product.status === 'PUBLISHED' ? labels.published : labels.draft}</Badge><Badge variant={product.visibility === 'PUBLIC' ? 'solid' : 'ghost'}>{product.visibility === 'PUBLIC' ? labels.visible : labels.hidden}</Badge><Badge variant="ghost">{product.sku}</Badge></Stack>
                        <Typography variant="h6">{product.name[locale]}</Typography>
                        <Typography color="text.secondary" variant="body2">{product.shortDescription[locale] ?? product.shortDescription.en ?? product.shortDescription.ar}</Typography>
                      </Stack>
                      <Stack alignItems={{ md: 'flex-end', xs: 'flex-start' }} spacing={0.5}>
                        <Stack alignItems="center" direction="row" spacing={1}><LocalOfferRounded color="secondary" fontSize="small" /><Typography variant="h6">{formatCurrency(product.basePrice, locale, currencyCode)}</Typography></Stack>
                        {product.compareAtPrice ? <Typography color="text.secondary" sx={{ textDecoration: 'line-through' }} variant="body2">{formatCurrency(product.compareAtPrice, locale, currencyCode)}</Typography> : null}
                      </Stack>
                    </Stack>
                    <Divider />
                    <Stack direction={{ md: 'row', xs: 'column' }} justifyContent="space-between" spacing={2}>
                      <Typography color="text.secondary" variant="body2">{product.categories.map((category) => category.name[locale]).join(' · ')} · {labels.stockQuantity}: {product.stockQuantity}</Typography>
                      <Stack direction="row" spacing={1.5}>
                        <Button disabled={busyKey === `product:status:${product.id}`} onClick={() => void toggleProductStatus(product)} size="sm" variant="secondary">{busyKey === `product:status:${product.id}` ? '...' : product.status === 'PUBLISHED' ? labels.unpublish : labels.publish}</Button>
                        <Button disabled={busyKey === `product:visibility:${product.id}`} onClick={() => void toggleProductVisibility(product)} size="sm" variant="ghost">{busyKey === `product:visibility:${product.id}` ? '...' : labels.toggleVisibility}</Button>
                      </Stack>
                    </Stack>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}
