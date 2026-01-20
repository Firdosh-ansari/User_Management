import { useEffect, useState, useRef } from "react";

const emptyUser = () => ({
  name: "",
  email: "",
  phone: "",
  website: "",
  address: { street: "", suite: "", city: "", zipcode: "" },
  company: { name: "" },
});

const UserModal = ({ user, onClose, onSave, onDelete }) => {
  if (!user) return null;
  const [form, setForm] = useState(user && user.id ? user : emptyUser());
  const firstRef = useRef(null);

  useEffect(() => {
    setForm(user && user.id ? user : emptyUser());
  }, [user]);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  useEffect(() => {
    firstRef.current?.focus();
  }, [firstRef, user]);

  const updateField = (path, value) => {
    if (path.startsWith("address.")) {
      const key = path.split(".")[1];
      setForm(prev => ({ ...prev, address: { ...(prev.address || {}), [key]: value } }));
    } else if (path.startsWith("company.")) {
      const key = path.split(".")[1];
      setForm(prev => ({ ...prev, company: { ...(prev.company || {}), [key]: value } }));
    } else {
      setForm(prev => ({ ...prev, [path]: value }));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSave({ ...form, id: form.id });
  };

  const handleDelete = async () => {
    if (!form.id) return;
    if (confirm("Delete this user?")) {
      onDelete(form.id);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">&times;</button>
        <h2>{form.id ? "Edit User" : "New User"}</h2>
        <form onSubmit={handleSave}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            <input ref={firstRef} placeholder="Name" value={form.name} onChange={(e) => updateField('name', e.target.value)} required />
            <input placeholder="Email" value={form.email} onChange={(e) => updateField('email', e.target.value)} required />
            <input placeholder="Phone" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} />
            <input placeholder="Website" value={form.website} onChange={(e) => updateField('website', e.target.value)} />
            <input placeholder="Company" value={form.company?.name || ''} onChange={(e) => updateField('company.name', e.target.value)} />
            <input placeholder="Street" value={form.address?.street || ''} onChange={(e) => updateField('address.street', e.target.value)} />
            <input placeholder="Suite" value={form.address?.suite || ''} onChange={(e) => updateField('address.suite', e.target.value)} />
            <input placeholder="City" value={form.address?.city || ''} onChange={(e) => updateField('address.city', e.target.value)} />
            <input placeholder="Zipcode" value={form.address?.zipcode || ''} onChange={(e) => updateField('address.zipcode', e.target.value)} />
            <div style={{display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8}}>
              {form.id && <button type="button" onClick={handleDelete} style={{background: '#ff6b6b', color: '#fff'}}>Delete</button>}
              <button type="button" onClick={onClose}>Cancel</button>
              <button type="submit" style={{background: '#38bdf8', color: '#fff'}}>Save</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;
