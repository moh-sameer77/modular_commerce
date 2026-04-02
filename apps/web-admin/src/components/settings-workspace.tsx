'use client';

import { startTransition, useDeferredValue, useEffect, useMemo, useState } from 'react';

import { useRouter } from 'next/navigation';

import AddRounded from '@mui/icons-material/AddRounded';
import BrandingWatermarkRounded from '@mui/icons-material/BrandingWatermarkRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import DynamicFormRounded from '@mui/icons-material/DynamicFormRounded';
import PaletteRounded from '@mui/icons-material/PaletteRounded';
import SettingsSuggestRounded from '@mui/icons-material/SettingsSuggestRounded';
import SmsRounded from '@mui/icons-material/SmsRounded';
import TranslateRounded from '@mui/icons-material/TranslateRounded';
import {
  Alert,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  MenuItem,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography
} from '@mui/material';

import { clientContentSections, getClientText, type ClientContentSection } from '@modular-commerce/config';
import type {
  AppLocale,
  ClientContentMap,
  FormFieldType,
  FormTarget,
  LocalizedValue,
  StoreBranding,
  StoreTheme
} from '@modular-commerce/types';
import { Badge, BrandMark, Button, Card, SectionHeading, useSnackbar } from '@modular-commerce/ui';

import type { StoreConfigurationResponse, StoreFormDefinitionResponse } from '@/lib/api';
import {
  createStoreFormField,
  deleteStoreFormField,
  updateStoreConfiguration,
  updateStoreFormField
} from '@/lib/api';

type SettingsWorkspaceProps = {
  forms: StoreFormDefinitionResponse[];
  locale: AppLocale;
  storeConfig: StoreConfigurationResponse;
};

type SettingsTab = 'branding' | 'forms' | 'strings';

type TranslateFn = (key: string, fallback?: LocalizedValue<string> | string) => string;

type NewFieldState = {
  helpTextAr: string;
  helpTextEn: string;
  key: string;
  labelAr: string;
  labelEn: string;
  placeholderAr: string;
  placeholderEn: string;
  required: boolean;
  sortOrder: string;
  type: FormFieldType;
};

type FormFieldUpdatePayload = {
  helpTextAr: string;
  helpTextEn: string;
  key: string;
  labelAr: string;
  labelEn: string;
  placeholderAr: string;
  placeholderEn: string;
  required: boolean;
  sortOrder: number;
  type: FormFieldType;
};

type FormFieldCreatePayload = Omit<FormFieldUpdatePayload, 'sortOrder'> & {
  sortOrder?: number;
};

const formTargetOrder: FormTarget[] = ['CHECKOUT', 'REGISTRATION', 'ADDRESS'];
const formTypeOptions: FormFieldType[] = ['text', 'textarea', 'phone', 'email', 'number', 'date', 'dropdown', 'checkbox', 'radio', 'toggle'];
const formTargetLabelKeys: Record<FormTarget, string> = {
  ADDRESS: 'admin.settings.form.address',
  CHECKOUT: 'admin.settings.form.checkout',
  REGISTRATION: 'admin.settings.form.registration'
};

function getEmptyFieldState(): NewFieldState {
  return {
    helpTextAr: '',
    helpTextEn: '',
    key: '',
    labelAr: '',
    labelEn: '',
    placeholderAr: '',
    placeholderEn: '',
    required: false,
    sortOrder: '',
    type: 'text'
  };
}

function humanizeKey(key: string) {
  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function formatCopy(template: string, values: Record<string, number | string>) {
  return Object.entries(values).reduce((message, [key, value]) => message.replaceAll(`{${key}}`, String(value)), template);
}

function fieldTypeLabel(type: FormFieldType, t: TranslateFn) {
  return t(`admin.settings.fieldType.${type}`, humanizeKey(type));
}

function formTargetLabel(target: FormTarget, t: TranslateFn) {
  return t(formTargetLabelKeys[target], humanizeKey(target));
}

function SelectionCard({
  active,
  body,
  eyebrow,
  onClick,
  title
}: {
  active: boolean;
  body: string;
  eyebrow?: string;
  onClick: () => void;
  title: string;
}) {
  return (
    <Card
      onClick={onClick}
      sx={{
        backgroundColor: active ? 'rgba(142, 162, 122, 0.08)' : 'background.paper',
        border: '1px solid',
        borderColor: active ? 'primary.main' : 'divider',
        cursor: 'pointer',
        minHeight: '100%',
        transform: active ? 'translateY(-2px)' : 'none',
        transition: 'background-color 160ms ease, border-color 160ms ease, transform 160ms ease'
      }}
    >
      <Stack spacing={1.25}>
        {eyebrow ? <Typography variant="overline">{eyebrow}</Typography> : null}
        <Typography variant="h6">{title}</Typography>
        <Typography color="text.secondary" variant="body2">
          {body}
        </Typography>
      </Stack>
    </Card>
  );
}

function FormFieldEditor({
  busyKey,
  field,
  onDelete,
  onSave,
  t
}: {
  busyKey: string | null;
  field: StoreFormDefinitionResponse['fields'][number];
  onDelete: (fieldId: string) => Promise<void>;
  onSave: (fieldId: string, payload: FormFieldUpdatePayload) => Promise<void>;
  t: TranslateFn;
}) {
  const [draft, setDraft] = useState<FormFieldUpdatePayload>({
    helpTextAr: field.helpText.ar,
    helpTextEn: field.helpText.en,
    key: field.key,
    labelAr: field.label.ar,
    labelEn: field.label.en,
    placeholderAr: field.placeholder.ar,
    placeholderEn: field.placeholder.en,
    required: field.required,
    sortOrder: field.sortOrder,
    type: field.type
  });

  useEffect(() => {
    setDraft({
      helpTextAr: field.helpText.ar,
      helpTextEn: field.helpText.en,
      key: field.key,
      labelAr: field.label.ar,
      labelEn: field.label.en,
      placeholderAr: field.placeholder.ar,
      placeholderEn: field.placeholder.en,
      required: field.required,
      sortOrder: field.sortOrder,
      type: field.type
    });
  }, [field]);

  return (
    <Card
      sx={{
        border: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Stack spacing={2.5}>
        <Stack alignItems={{ md: 'center', xs: 'flex-start' }} direction={{ md: 'row', xs: 'column' }} justifyContent="space-between" spacing={2}>
          <Stack alignItems="center" direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
            <Badge variant="ghost">{draft.key}</Badge>
            <Badge variant="soft">{fieldTypeLabel(draft.type, t)}</Badge>
            {draft.required ? <Badge variant="solid">{t('admin.settings.required')}</Badge> : null}
          </Stack>
          <Stack direction={{ sm: 'row', xs: 'column' }} spacing={1.25}>
            <Button
              loading={busyKey === `delete:${field.id}`}
              onClick={() => void onDelete(field.id)}
              startIcon={<DeleteOutlineRounded />}
              variant="ghost"
            >
              {t('admin.settings.deleteField')}
            </Button>
            <Button loading={busyKey === `save:${field.id}`} onClick={() => void onSave(field.id, draft)} size="sm">
              {t('admin.settings.saveField')}
            </Button>
          </Stack>
        </Stack>

        <Grid container spacing={2}>
          <Grid size={{ md: 4, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.fieldKey')}
              onChange={(event) => setDraft((current) => ({ ...current, key: event.target.value }))}
              value={draft.key}
            />
          </Grid>
          <Grid size={{ md: 4, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.fieldType')}
              onChange={(event) => setDraft((current) => ({ ...current, type: event.target.value as FormFieldType }))}
              select
              value={draft.type}
            >
              {formTypeOptions.map((entry) => (
                <MenuItem key={entry} value={entry}>
                  {fieldTypeLabel(entry, t)}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ md: 4, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.sort')}
              onChange={(event) => setDraft((current) => ({ ...current, sortOrder: Number(event.target.value) }))}
              type="number"
              value={draft.sortOrder}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.labelAr')}
              onChange={(event) => setDraft((current) => ({ ...current, labelAr: event.target.value }))}
              value={draft.labelAr}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.labelEn')}
              onChange={(event) => setDraft((current) => ({ ...current, labelEn: event.target.value }))}
              value={draft.labelEn}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.placeholderAr')}
              onChange={(event) => setDraft((current) => ({ ...current, placeholderAr: event.target.value }))}
              value={draft.placeholderAr}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.placeholderEn')}
              onChange={(event) => setDraft((current) => ({ ...current, placeholderEn: event.target.value }))}
              value={draft.placeholderEn}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.helpTextAr')}
              multiline
              onChange={(event) => setDraft((current) => ({ ...current, helpTextAr: event.target.value }))}
              rows={2}
              value={draft.helpTextAr}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.helpTextEn')}
              multiline
              onChange={(event) => setDraft((current) => ({ ...current, helpTextEn: event.target.value }))}
              rows={2}
              value={draft.helpTextEn}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={draft.required}
                  onChange={(event) => setDraft((current) => ({ ...current, required: event.target.checked }))}
                />
              }
              label={t('admin.settings.requiredField')}
            />
          </Grid>
        </Grid>
      </Stack>
    </Card>
  );
}

function AddFieldDialog({
  busy,
  onClose,
  onSubmit,
  open,
  t,
  target
}: {
  busy: boolean;
  onClose: () => void;
  onSubmit: (payload: FormFieldCreatePayload) => Promise<void>;
  open: boolean;
  t: TranslateFn;
  target: FormTarget;
}) {
  const [draft, setDraft] = useState<NewFieldState>(getEmptyFieldState());

  useEffect(() => {
    if (!open) {
      setDraft(getEmptyFieldState());
    }
  }, [open]);

  async function handleSubmit() {
    await onSubmit({
      helpTextAr: draft.helpTextAr,
      helpTextEn: draft.helpTextEn,
      key: draft.key,
      labelAr: draft.labelAr,
      labelEn: draft.labelEn,
      placeholderAr: draft.placeholderAr,
      placeholderEn: draft.placeholderEn,
      required: draft.required,
      ...(draft.sortOrder.trim().length > 0 ? { sortOrder: Number(draft.sortOrder) } : {}),
      type: draft.type
    });
  }

  return (
    <Dialog fullWidth maxWidth="md" onClose={onClose} open={open}>
      <DialogTitle>{formatCopy(t('admin.settings.addFieldTo'), { form: formTargetLabel(target, t) })}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ pt: 1 }}>
          <Grid size={{ md: 4, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.fieldKey')}
              onChange={(event) => setDraft((current) => ({ ...current, key: event.target.value }))}
              value={draft.key}
            />
          </Grid>
          <Grid size={{ md: 4, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.fieldType')}
              onChange={(event) => setDraft((current) => ({ ...current, type: event.target.value as FormFieldType }))}
              select
              value={draft.type}
            >
              {formTypeOptions.map((entry) => (
                <MenuItem key={entry} value={entry}>
                  {fieldTypeLabel(entry, t)}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ md: 4, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.sort')}
              onChange={(event) => setDraft((current) => ({ ...current, sortOrder: event.target.value }))}
              type="number"
              value={draft.sortOrder}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.labelAr')}
              onChange={(event) => setDraft((current) => ({ ...current, labelAr: event.target.value }))}
              value={draft.labelAr}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.labelEn')}
              onChange={(event) => setDraft((current) => ({ ...current, labelEn: event.target.value }))}
              value={draft.labelEn}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.placeholderAr')}
              onChange={(event) => setDraft((current) => ({ ...current, placeholderAr: event.target.value }))}
              value={draft.placeholderAr}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.placeholderEn')}
              onChange={(event) => setDraft((current) => ({ ...current, placeholderEn: event.target.value }))}
              value={draft.placeholderEn}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.helpTextAr')}
              multiline
              onChange={(event) => setDraft((current) => ({ ...current, helpTextAr: event.target.value }))}
              rows={2}
              value={draft.helpTextAr}
            />
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              label={t('admin.settings.helpTextEn')}
              multiline
              onChange={(event) => setDraft((current) => ({ ...current, helpTextEn: event.target.value }))}
              rows={2}
              value={draft.helpTextEn}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={draft.required}
                  onChange={(event) => setDraft((current) => ({ ...current, required: event.target.checked }))}
                />
              }
              label={t('admin.settings.requiredField')}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ pb: 3, px: 3 }}>
        <Button onClick={onClose} variant="ghost">
          {t('admin.settings.cancel')}
        </Button>
        <Button loading={busy} onClick={() => void handleSubmit()}>
          {t('admin.settings.addField')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export function SettingsWorkspace({ forms, locale, storeConfig }: SettingsWorkspaceProps) {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const [tab, setTab] = useState<SettingsTab>('branding');
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [formsError, setFormsError] = useState<string | null>(null);
  const [stringsError, setStringsError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const t: TranslateFn = (key, fallback) => getClientText(storeConfig.content, key, locale, fallback);

  const sortedForms = useMemo<StoreFormDefinitionResponse[]>(
    () => [...forms].sort((left, right) => formTargetOrder.indexOf(left.target) - formTargetOrder.indexOf(right.target)),
    [forms]
  );

  const [selectedFormTarget, setSelectedFormTarget] = useState<FormTarget>(sortedForms[0]?.target ?? 'CHECKOUT');
  const [selectedStringSection, setSelectedStringSection] = useState<string>(clientContentSections[0]?.id ?? 'admin.settings');

  const [storeName, setStoreName] = useState(storeConfig.storeName);
  const [taxRate, setTaxRate] = useState(String(storeConfig.taxRate));
  const [shippingFee, setShippingFee] = useState(String(storeConfig.shippingFee));
  const [customerOtpEnabled, setCustomerOtpEnabled] = useState(storeConfig.customerOtpEnabled);
  const [paymentMethods, setPaymentMethods] = useState<Set<'cod' | 'meps'>>(
    new Set(storeConfig.paymentMethods.filter((entry): entry is 'cod' | 'meps' => entry === 'cod' || entry === 'meps'))
  );
  const [brandingDraft, setBrandingDraft] = useState<StoreBranding>(storeConfig.branding);
  const [themeDraft, setThemeDraft] = useState<StoreTheme>(storeConfig.theme);
  const [contentDraft, setContentDraft] = useState<ClientContentMap>(storeConfig.content);

  const activeForm = sortedForms.find((form) => form.target === selectedFormTarget) ?? sortedForms[0] ?? null;

  const filteredContentSections = useMemo<ClientContentSection[]>(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    return clientContentSections
      .map((section) => ({
        ...section,
        entries: section.entries.filter((key) => {
          if (!normalizedQuery) {
            return true;
          }

          const value = contentDraft[key];
          return (
            key.toLowerCase().includes(normalizedQuery) ||
            humanizeKey(key).toLowerCase().includes(normalizedQuery) ||
            value?.en.toLowerCase().includes(normalizedQuery) ||
            value?.ar.toLowerCase().includes(normalizedQuery)
          );
        })
      }))
      .filter((section) => section.entries.length > 0);
  }, [contentDraft, deferredQuery]);

  const activeStringSection =
    filteredContentSections.find((section) => section.id === selectedStringSection) ?? filteredContentSections[0] ?? null;

  function togglePaymentMethod(method: 'cod' | 'meps') {
    setPaymentMethods((current) => {
      const next = new Set(current);

      if (next.has(method)) {
        next.delete(method);
      } else {
        next.add(method);
      }

      return next;
    });
  }

  async function saveBrandingAndTheme() {
    const nextTaxRate = Number(taxRate);
    const nextShippingFee = Number(shippingFee);

    setBusyKey('brand-settings');
    setSaveError(null);

    try {
      await updateStoreConfiguration({
        branding: brandingDraft,
        customerOtpEnabled,
        paymentMethods: [...paymentMethods],
        shippingFee: Number.isFinite(nextShippingFee) ? nextShippingFee : 0,
        storeName,
        taxRate: Number.isFinite(nextTaxRate) ? nextTaxRate : 0,
        theme: themeDraft,
        themeName: themeDraft.name
      });
      showSnackbar(t('admin.settings.brandSaved'), 'success');
      startTransition(() => router.refresh());
    } catch (error) {
      const message = error instanceof Error ? error.message : t('admin.settings.saveError');
      setSaveError(message);
      showSnackbar(message, 'error');
    } finally {
      setBusyKey(null);
    }
  }

  async function saveTranslations() {
    setBusyKey('content-settings');
    setStringsError(null);

    try {
      await updateStoreConfiguration({
        content: contentDraft
      });
      showSnackbar(t('admin.settings.stringsSaved'), 'success');
      startTransition(() => router.refresh());
    } catch (error) {
      const message = error instanceof Error ? error.message : t('admin.settings.stringsError');
      setStringsError(message);
      showSnackbar(message, 'error');
    } finally {
      setBusyKey(null);
    }
  }

  async function handleCreateField(payload: FormFieldCreatePayload) {
    if (!activeForm) {
      return;
    }

    setBusyKey(`create:${activeForm.target}`);
    setFormsError(null);

    try {
      await createStoreFormField(activeForm.target, payload);
      showSnackbar(t('admin.settings.fieldAdded'), 'success');
      setFormDialogOpen(false);
      startTransition(() => router.refresh());
    } catch (error) {
      const message = error instanceof Error ? error.message : t('admin.settings.fieldActionError');
      setFormsError(message);
      showSnackbar(message, 'error');
      throw error;
    } finally {
      setBusyKey(null);
    }
  }

  async function handleSaveField(fieldId: string, payload: FormFieldUpdatePayload) {
    setBusyKey(`save:${fieldId}`);
    setFormsError(null);

    try {
      await updateStoreFormField(fieldId, payload);
      showSnackbar(t('admin.settings.fieldSaved'), 'success');
      startTransition(() => router.refresh());
    } catch (error) {
      const message = error instanceof Error ? error.message : t('admin.settings.fieldActionError');
      setFormsError(message);
      showSnackbar(message, 'error');
    } finally {
      setBusyKey(null);
    }
  }

  async function handleDeleteField(fieldId: string) {
    setBusyKey(`delete:${fieldId}`);
    setFormsError(null);

    try {
      await deleteStoreFormField(fieldId);
      showSnackbar(t('admin.settings.fieldDeleted'), 'info');
      startTransition(() => router.refresh());
    } catch (error) {
      const message = error instanceof Error ? error.message : t('admin.settings.fieldActionError');
      setFormsError(message);
      showSnackbar(message, 'error');
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <Stack spacing={3.5} sx={{ pb: 6 }}>
      <SectionHeading
        body={t('admin.settings.screenIntro', t('admin.settings.body'))}
        eyebrow={t('admin.nav.settings')}
        title={t('admin.settings.title')}
      />

      <Card
        inset={
          <Tabs onChange={(_event, value) => setTab(value as SettingsTab)} value={tab} variant="scrollable">
            <Tab
              icon={<BrandingWatermarkRounded fontSize="small" />}
              iconPosition="start"
              label={t('admin.settings.brandingAndThemeTab')}
              value="branding"
            />
            <Tab
              icon={<DynamicFormRounded fontSize="small" />}
              iconPosition="start"
              label={t('admin.settings.formsTab')}
              value="forms"
            />
            <Tab
              icon={<TranslateRounded fontSize="small" />}
              iconPosition="start"
              label={t('admin.settings.stringsTab')}
              value="strings"
            />
          </Tabs>
        }
      >
        {tab === 'branding' ? (
          <Grid container spacing={3}>
            <Grid size={{ lg: 4, xs: 12 }}>
              <Card
                heading={t('admin.settings.previewTitle')}
                inset={
                  <Stack spacing={2.5} sx={{ p: 2.5 }}>
                    <BrandMark branding={brandingDraft} locale={locale} subtitle={storeConfig.countryName[locale]} />
                    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                      {Object.entries(themeDraft.palette).map(([key, value]) => (
                        <Stack key={key} spacing={0.75} sx={{ alignItems: 'center' }}>
                          <Box
                            sx={{
                              backgroundColor: value,
                              border: '1px solid',
                              borderColor: 'divider',
                              borderRadius: 999,
                              height: 32,
                              width: 32
                            }}
                          />
                          <Typography color="text.secondary" variant="caption">
                            {humanizeKey(key)}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                    <Box
                      sx={{
                        background: themeDraft.palette.accentSoft,
                        border: '1px solid',
                        borderColor: themeDraft.palette.border,
                        borderRadius: themeDraft.radius,
                        color: themeDraft.palette.foreground,
                        p: 2.25
                      }}
                    >
                      <Stack spacing={1.5}>
                        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                          <Badge variant="soft">{themeDraft.name}</Badge>
                          <Badge variant="ghost">{storeConfig.currencyCode}</Badge>
                        </Stack>
                        <Typography sx={{ fontFamily: themeDraft.fontStacks.display }} variant="h5">
                          {storeName}
                        </Typography>
                        <Typography sx={{ color: themeDraft.palette.muted }} variant="body2">
                          {t('admin.settings.previewBody')}
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>
                }
              >
                <Typography color="text.secondary" variant="body2">
                  {t('admin.settings.brandingHelp')}
                </Typography>
              </Card>
            </Grid>

            <Grid size={{ lg: 8, xs: 12 }}>
              <Stack spacing={3}>
                <Card
                  heading={t('admin.settings.identityTitle')}
                  inset={
                    <Stack alignItems="center" direction="row" spacing={1.25} sx={{ p: 2 }}>
                      <SettingsSuggestRounded color="primary" />
                      <Typography color="text.secondary" variant="body2">
                        {t('admin.settings.identityBody')}
                      </Typography>
                    </Stack>
                  }
                >
                  <Grid container spacing={2}>
                    <Grid size={{ md: 6, xs: 12 }}>
                      <TextField fullWidth label={t('admin.settings.storeName')} onChange={(event) => setStoreName(event.target.value)} value={storeName} />
                    </Grid>
                    <Grid size={{ md: 6, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.logoImageUrl')}
                        onChange={(event) =>
                          setBrandingDraft((current) => ({
                            ...current,
                            logo: {
                              ...current.logo,
                              imageUrl: event.target.value || null
                            }
                          }))
                        }
                        value={brandingDraft.logo.imageUrl ?? ''}
                      />
                    </Grid>
                    <Grid size={{ md: 4, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.logoMark')}
                        onChange={(event) =>
                          setBrandingDraft((current) => ({
                            ...current,
                            logo: {
                              ...current.logo,
                              mark: event.target.value
                            }
                          }))
                        }
                        value={brandingDraft.logo.mark}
                      />
                    </Grid>
                    <Grid size={{ md: 4, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.wordmarkAr')}
                        onChange={(event) =>
                          setBrandingDraft((current) => ({
                            ...current,
                            wordmark: {
                              ...current.wordmark,
                              ar: event.target.value
                            }
                          }))
                        }
                        value={brandingDraft.wordmark.ar}
                      />
                    </Grid>
                    <Grid size={{ md: 4, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.wordmarkEn')}
                        onChange={(event) =>
                          setBrandingDraft((current) => ({
                            ...current,
                            wordmark: {
                              ...current.wordmark,
                              en: event.target.value
                            }
                          }))
                        }
                        value={brandingDraft.wordmark.en}
                      />
                    </Grid>
                    <Grid size={{ md: 6, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.logoAltAr')}
                        onChange={(event) =>
                          setBrandingDraft((current) => ({
                            ...current,
                            logo: {
                              ...current.logo,
                              alt: {
                                ...current.logo.alt,
                                ar: event.target.value
                              }
                            }
                          }))
                        }
                        value={brandingDraft.logo.alt.ar}
                      />
                    </Grid>
                    <Grid size={{ md: 6, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.logoAltEn')}
                        onChange={(event) =>
                          setBrandingDraft((current) => ({
                            ...current,
                            logo: {
                              ...current.logo,
                              alt: {
                                ...current.logo.alt,
                                en: event.target.value
                              }
                            }
                          }))
                        }
                        value={brandingDraft.logo.alt.en}
                      />
                    </Grid>
                  </Grid>
                </Card>

                <Card
                  heading={t('admin.settings.themeTitle')}
                  inset={
                    <Stack alignItems="center" direction="row" spacing={1.25} sx={{ p: 2 }}>
                      <PaletteRounded color="primary" />
                      <Typography color="text.secondary" variant="body2">
                        {t('admin.settings.themeBody')}
                      </Typography>
                    </Stack>
                  }
                >
                  <Grid container spacing={2}>
                    <Grid size={{ md: 6, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.themeName')}
                        onChange={(event) => setThemeDraft((current) => ({ ...current, name: event.target.value }))}
                        value={themeDraft.name}
                      />
                    </Grid>
                    <Grid size={{ md: 6, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.radius')}
                        onChange={(event) => setThemeDraft((current) => ({ ...current, radius: event.target.value }))}
                        value={themeDraft.radius}
                      />
                    </Grid>
                    {Object.entries(themeDraft.palette).map(([key, value]) => (
                      <Grid key={key} size={{ md: 4, xs: 12 }}>
                        <TextField
                          fullWidth
                          label={humanizeKey(key)}
                          onChange={(event) =>
                            setThemeDraft((current) => ({
                              ...current,
                              palette: {
                                ...current.palette,
                                [key]: event.target.value
                              }
                            }))
                          }
                          slotProps={{ inputLabel: { shrink: true } }}
                          type="color"
                          value={value}
                        />
                      </Grid>
                    ))}
                    <Grid size={{ md: 6, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.bodyFont')}
                        onChange={(event) =>
                          setThemeDraft((current) => ({
                            ...current,
                            fontStacks: {
                              ...current.fontStacks,
                              body: event.target.value
                            }
                          }))
                        }
                        value={themeDraft.fontStacks.body}
                      />
                    </Grid>
                    <Grid size={{ md: 6, xs: 12 }}>
                      <TextField
                        fullWidth
                        label={t('admin.settings.displayFont')}
                        onChange={(event) =>
                          setThemeDraft((current) => ({
                            ...current,
                            fontStacks: {
                              ...current.fontStacks,
                              display: event.target.value
                            }
                          }))
                        }
                        value={themeDraft.fontStacks.display}
                      />
                    </Grid>
                  </Grid>
                </Card>

                <Card
                  heading={t('admin.settings.operationalTitle')}
                  inset={
                    <Stack alignItems="center" direction="row" spacing={1.25} sx={{ p: 2 }}>
                      <SmsRounded color="primary" />
                      <Typography color="text.secondary" variant="body2">
                        {t('admin.settings.operationalBody')}
                      </Typography>
                    </Stack>
                  }
                >
                  <Stack spacing={2.25}>
                    <Grid container spacing={2}>
                      <Grid size={{ md: 6, xs: 12 }}>
                        <TextField
                          fullWidth
                          label={t('admin.settings.taxRate')}
                          onChange={(event) => setTaxRate(event.target.value)}
                          type="number"
                          value={taxRate}
                        />
                      </Grid>
                      <Grid size={{ md: 6, xs: 12 }}>
                        <TextField
                          fullWidth
                          label={t('admin.settings.shippingFee')}
                          onChange={(event) => setShippingFee(event.target.value)}
                          type="number"
                          value={shippingFee}
                        />
                      </Grid>
                    </Grid>
                    <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, p: 2.25 }}>
                      <Stack spacing={1.5}>
                        <Typography variant="subtitle1">{t('admin.settings.paymentChannels')}</Typography>
                        <Stack direction={{ sm: 'row', xs: 'column' }} spacing={1.5}>
                          {(['cod', 'meps'] as const).map((method) => (
                            <FormControlLabel
                              control={
                                <Switch
                                  checked={paymentMethods.has(method)}
                                  onChange={() => togglePaymentMethod(method)}
                                />
                              }
                              key={method}
                              label={method.toUpperCase()}
                            />
                          ))}
                        </Stack>
                      </Stack>
                    </Box>
                    <Box sx={{ border: '1px solid', borderColor: customerOtpEnabled ? 'primary.main' : 'divider', borderRadius: 4, p: 2.25 }}>
                      <Stack alignItems="center" direction="row" justifyContent="space-between" spacing={2}>
                        <Typography variant="subtitle1">{t('admin.settings.customerOtp')}</Typography>
                        <Switch checked={customerOtpEnabled} onChange={(event) => setCustomerOtpEnabled(event.target.checked)} />
                      </Stack>
                    </Box>
                    {saveError ? <Alert severity="error">{saveError}</Alert> : null}
                    <Button loading={busyKey === 'brand-settings'} onClick={() => void saveBrandingAndTheme()} size="lg">
                      {t('admin.settings.saveClientSettings')}
                    </Button>
                  </Stack>
                </Card>
              </Stack>
            </Grid>
          </Grid>
        ) : null}

        {tab === 'forms' ? (
          <Stack spacing={3}>
            <Card
              heading={t('admin.settings.formsTitle')}
              inset={
                <Stack alignItems="center" direction="row" spacing={1.25} sx={{ p: 2 }}>
                  <DynamicFormRounded color="primary" />
                  <Typography color="text.secondary" variant="body2">
                    {t('admin.settings.formsBody')}
                  </Typography>
                </Stack>
              }
            >
              <Stack spacing={3}>
                {sortedForms.length > 0 ? (
                  <>
                    <Grid container spacing={2}>
                      {sortedForms.map((form) => (
                        <Grid key={form.target} size={{ md: 4, xs: 12 }}>
                          <SelectionCard
                            active={form.target === activeForm?.target}
                            body={formatCopy(t('admin.settings.fieldsOnScreen'), { count: form.fields.length })}
                            eyebrow={formTargetLabel(form.target, t)}
                            onClick={() => setSelectedFormTarget(form.target)}
                            title={form.name[locale]}
                          />
                        </Grid>
                      ))}
                    </Grid>

                    {activeForm ? (
                      <Card
                        heading={activeForm.name[locale]}
                        inset={
                          <Stack
                            alignItems={{ md: 'center', xs: 'flex-start' }}
                            direction={{ md: 'row', xs: 'column' }}
                            justifyContent="space-between"
                            spacing={2}
                            sx={{ p: 2 }}
                          >
                            <Stack alignItems="center" direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                              <Badge variant="ghost">{formTargetLabel(activeForm.target, t)}</Badge>
                              <Badge variant="soft">
                                {formatCopy(t('admin.settings.fieldCount'), { count: activeForm.fields.length })}
                              </Badge>
                            </Stack>
                            <Button
                              loading={busyKey === `create:${activeForm.target}`}
                              onClick={() => setFormDialogOpen(true)}
                              size="sm"
                              startIcon={<AddRounded />}
                            >
                              {t('admin.settings.addField')}
                            </Button>
                          </Stack>
                        }
                      >
                        <Stack spacing={2.5}>
                          {formsError ? <Alert severity="error">{formsError}</Alert> : null}
                          {activeForm.fields.map((field) => (
                            <FormFieldEditor
                              busyKey={busyKey}
                              field={field}
                              key={field.id}
                              onDelete={handleDeleteField}
                              onSave={handleSaveField}
                              t={t}
                            />
                          ))}
                        </Stack>
                      </Card>
                    ) : null}
                  </>
                ) : (
                  <Alert severity="info">{t('admin.settings.noForms')}</Alert>
                )}
              </Stack>
            </Card>
          </Stack>
        ) : null}

        {tab === 'strings' ? (
          <Stack spacing={3}>
            <Card
              heading={t('admin.settings.stringsTitle')}
              inset={
                <Stack alignItems="center" direction="row" spacing={1.25} sx={{ p: 2 }}>
                  <TranslateRounded color="primary" />
                  <Typography color="text.secondary" variant="body2">
                    {t('admin.settings.stringsBody')}
                  </Typography>
                </Stack>
              }
            >
              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  label={t('admin.settings.searchStrings')}
                  onChange={(event) => setQuery(event.target.value)}
                  value={query}
                />

                {filteredContentSections.length > 0 ? (
                  <>
                    <Tabs
                      onChange={(_event, value) => setSelectedStringSection(value as string)}
                      value={activeStringSection?.id ?? false}
                      variant="scrollable"
                    >
                      {filteredContentSections.map((section) => (
                        <Tab key={section.id} label={section.label[locale]} value={section.id} />
                      ))}
                    </Tabs>

                    {activeStringSection ? (
                      <Card heading={activeStringSection.label[locale]}>
                        <Grid container spacing={2}>
                          {activeStringSection.entries.map((key) => (
                            <Grid key={key} size={{ xs: 12 }}>
                              <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, p: 2.25 }}>
                                <Stack spacing={1.5}>
                                  <Stack spacing={0.5}>
                                    <Typography variant="subtitle1">
                                      {humanizeKey(key.split('.').slice(-1)[0] ?? key)}
                                    </Typography>
                                    <Typography color="text.secondary" variant="caption">
                                      {key}
                                    </Typography>
                                  </Stack>
                                  <Grid container spacing={2}>
                                    <Grid size={{ md: 6, xs: 12 }}>
                                      <TextField
                                        fullWidth
                                        label={t('admin.settings.labelAr', 'Arabic')}
                                        multiline
                                        onChange={(event) =>
                                          setContentDraft((current) => ({
                                            ...current,
                                            [key]: {
                                              ...(current[key] ?? { ar: '', en: '' }),
                                              ar: event.target.value
                                            }
                                          }))
                                        }
                                        rows={2}
                                        value={contentDraft[key]?.ar ?? ''}
                                      />
                                    </Grid>
                                    <Grid size={{ md: 6, xs: 12 }}>
                                      <TextField
                                        fullWidth
                                        label={t('admin.settings.labelEn', 'English')}
                                        multiline
                                        onChange={(event) =>
                                          setContentDraft((current) => ({
                                            ...current,
                                            [key]: {
                                              ...(current[key] ?? { ar: '', en: '' }),
                                              en: event.target.value
                                            }
                                          }))
                                        }
                                        rows={2}
                                        value={contentDraft[key]?.en ?? ''}
                                      />
                                    </Grid>
                                  </Grid>
                                </Stack>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </Card>
                    ) : null}
                  </>
                ) : (
                  <Alert severity="info">{t('admin.settings.noStrings')}</Alert>
                )}

                {stringsError ? <Alert severity="error">{stringsError}</Alert> : null}
                <Button loading={busyKey === 'content-settings'} onClick={() => void saveTranslations()} size="lg">
                  {t('admin.settings.saveStrings')}
                </Button>
              </Stack>
            </Card>
          </Stack>
        ) : null}
      </Card>

      {activeForm ? (
        <AddFieldDialog
          busy={busyKey === `create:${activeForm.target}`}
          onClose={() => setFormDialogOpen(false)}
          onSubmit={handleCreateField}
          open={formDialogOpen}
          t={t}
          target={activeForm.target}
        />
      ) : null}
    </Stack>
  );
}
