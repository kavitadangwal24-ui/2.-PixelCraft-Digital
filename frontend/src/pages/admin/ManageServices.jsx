
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  X,
  BriefcaseBusiness,
} from "lucide-react";
import { motion } from "framer-motion";
import api from "../../services/api";

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchServices = async () => {
    try {
      const response = await api.get("/services");
      setServices(response.data.services || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load services. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const serviceName = name.trim();
    const serviceDescription = description.trim();

    if (!serviceName || !serviceDescription) {
      setError("Please fill in all fields.");
      return;
    }

    setError("");
    setMessage("");
    setSaving(true);

    try {
      if (editingId) {
        await api.put(`/services/${editingId}`, {
          name: serviceName,
          description: serviceDescription,
        });

        setMessage("Service updated successfully!");
      } else {
        await api.post("/services", {
          name: serviceName,
          description: serviceDescription,
        });

        setMessage("Service added successfully!");
      }

      resetForm();
      await fetchServices();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save service. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (service) => {
    setEditingId(service._id);
    setName(service.name);
    setDescription(service.description);
    setError("");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service? This action cannot be undone."
    );

    if (!confirmed) return;

    setError("");
    setMessage("");
    setDeletingId(id);

    try {
      await api.delete(`/services/${id}`);
      setMessage("Service deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchServices();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete service. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="manage-page">
      <header className="manage-header">
        <div>
          <Link to="/admin/dashboard" className="manage-back">
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <p className="manage-eyebrow">ADMIN PANEL</p>
          <h1>Manage Services</h1>

          <p>
            Add, edit, and manage the services displayed on your
            public website.
          </p>
        </div>

        <span className="service-count">
          <BriefcaseBusiness size={17} />
          {services.length} Services
        </span>
      </header>

      {error && (
        <div className="manage-alert error" role="alert">
          {error}
        </div>
      )}

      {message && (
        <div className="manage-alert success" role="status">
          {message}
        </div>
      )}

      <motion.section
        className="service-form-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="manage-form-heading">
          <div>
            <span>{editingId ? "UPDATE SERVICE" : "NEW SERVICE"}</span>
            <h2>{editingId ? "Edit Service" : "Add a Service"}</h2>
          </div>

          {editingId && (
            <button
              type="button"
              className="cancel-edit"
              onClick={() => {
                resetForm();
                setError("");
                setMessage("");
              }}
            >
              <X size={17} />
              Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="service-name">Service Name</label>

          <input
            id="service-name"
            type="text"
            placeholder="e.g. Web Development"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            required
          />

          <label htmlFor="service-description">
            Short Description
          </label>

          <textarea
            id="service-description"
            placeholder="Describe your service..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
            rows={4}
            required
          />

          <button type="submit" disabled={saving}>
            {saving ? (
              "Saving..."
            ) : (
              <>
                {editingId ? <Pencil size={17} /> : <Plus size={18} />}
                {editingId ? "Update Service" : "Add Service"}
              </>
            )}
          </button>
        </form>
      </motion.section>

      <section className="services-list-section">
        <div className="manage-list-heading">
          <div>
            <span>YOUR CONTENT</span>
            <h2>All Services</h2>
          </div>
        </div>

        {loading ? (
          <div className="manage-empty">
            <p>Loading services...</p>
          </div>
        ) : services.length === 0 ? (
          <div className="manage-empty">
            <Plus size={30} />
            <h3>No services added yet</h3>
            <p>Use the form above to add your first service.</p>
          </div>
        ) : (
          <div className="manage-services-list">
            {services.map((service, index) => (
              <motion.article
                className="manage-service-item"
                key={service._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="manage-service-content">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="manage-service-actions">
                  <button
                    type="button"
                    className="edit-service"
                    onClick={() => handleEdit(service)}
                    aria-label={`Edit ${service.name}`}
                    title="Edit service"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    className="delete-service"
                    onClick={() => handleDelete(service._id)}
                    disabled={deletingId === service._id}
                    aria-label={`Delete ${service.name}`}
                    title="Delete service"
                  >
                    {deletingId === service._id
                      ? "..."
                      : <Trash2 size={17} />}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ManageServices;
