import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Tax } from '../types/tax';
import type { Country } from '../types/country';
import { taxApi } from '../api/taxApi';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Modal } from './ui/Modal';
import { useToast } from './ui/ToastProvider';

interface EditTaxModalProps {
  tax: Tax;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedTax: Tax) => void;
}

export const EditTaxModal = ({ tax, isOpen, onClose, onSave }: EditTaxModalProps) => {
  const { show } = useToast();

  // Local form state holds only the editable fields.
  const [formData, setFormData] = useState<Partial<Tax>>({
    name: tax.name,
    country: tax.country,
  });
  const [countries, setCountries] = useState<Country[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const fetchCountries = async () => {
      setLoadingCountries(true);
      setError(null);
      try {
        const data = await taxApi.getCountries();
        setCountries(data);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load countries';
        setError(message);
      } finally {
        setLoadingCountries(false);
      }
    };

    fetchCountries();
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const updatedTax = {
        ...tax,
        name: formData.name || tax.name,
        country: formData.country || tax.country,
      };

      const response = await taxApi.updateTax(tax.id, updatedTax);
      onSave(response);
      // Show a success toast and close the modal on success.
      show('Tax updated successfully', 'success');
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save changes';
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="ds-modal-content">
        <div className="ds-modal-header">
          <h2 className="ds-modal-title">Edit Tax</h2>
          <button onClick={onClose} className="ds-modal-close-button" aria-label="Close modal">
            <X className="ds-modal-close-icon" />
          </button>
        </div>

        <form onSubmit={handleSave} className="ds-modal-body">
          {error && <div className="ds-form-error">{error}</div>}

          <div className="ds-form-group">
            <label htmlFor="name" className="ds-form-label">
              Name
            </label>
            <Input
              type="text"
              id="name"
              name="name"
              value={formData.name || ''}
              onChange={handleChange}
              placeholder="Enter tax name"
            />
          </div>

          <div className="ds-form-group">
            <label htmlFor="country" className="ds-form-label">
              Country
            </label>
            {loadingCountries ? (
              <div className="ds-modal-loading">
                <div className="ds-loading-spinner" />
              </div>
            ) : (
              <Select id="country" name="country" value={formData.country || ''} onChange={handleChange}>
                <option value="">Select a country</option>
                {countries.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </Select>
            )}
          </div>

          <div className="ds-modal-footer">
            <Button type="button" onClick={onClose} className="ds-button-secondary" disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" className="ds-button-primary" disabled={saving || loadingCountries}>
              {saving ? (
                <>
                  <span className="ds-loading-spinner ds-loading-inline" /> Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};
