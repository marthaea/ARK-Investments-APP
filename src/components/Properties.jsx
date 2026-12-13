import React, { useEffect, useMemo, useState } from "react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "./firebase";
import { Link } from "react-router-dom";
import "./properties.css"; // External CSS file for styles
import fallbackImage from "./property.jpeg";
import useIsAdmin from "./useIsAdmin";

const SORTS = {
  newest: { label: "As listed", compare: null },
  priceLow: { label: "Price: low to high", compare: (a, b) => Number(a.price ?? 0) - Number(b.price ?? 0) },
  priceHigh: { label: "Price: high to low", compare: (a, b) => Number(b.price ?? 0) - Number(a.price ?? 0) },
  name: { label: "Name: A to Z", compare: (a, b) => String(a.name ?? "").localeCompare(String(b.name ?? "")) },
};

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const isAdmin = useIsAdmin();
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });

  // Fetch properties from Firestore
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "properties"));
        const propertyList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        console.log("Fetched Properties:", propertyList); // Log the data to check the image URL
        setProperties(propertyList);
        setLoading(false); // Stop loading after data is fetched
      } catch (error) {
        console.error("Error fetching properties:", error);
        setLoading(false); // Stop loading even if there's an error
      }
    };

    fetchProperties();
  }, []);

  // Search words match the name or description, so a place name like "Kololo" also works.
  const shown = useMemo(() => {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    const min = minPrice === "" ? -Infinity : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);
    const list = properties.filter((p) => {
      const text = `${p.name ?? ""} ${p.description ?? ""}`.toLowerCase();
      const price = Number(p.price ?? 0);
      return words.every((w) => text.includes(w)) && price >= min && price <= max;
    });
    const compare = SORTS[sort].compare;
    return compare ? [...list].sort(compare) : list;
  }, [properties, search, minPrice, maxPrice, sort]);

  const filtersOn = search !== "" || minPrice !== "" || maxPrice !== "";
  const clearFilters = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Add property to Firestore
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "properties"), {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price), // Ensure price is a number
        image: formData.image,
      });
      alert("Property added successfully!");
      setFormData({ name: "", description: "", price: "", image: "" }); // Reset form

      // Refresh property list after adding
      const querySnapshot = await getDocs(collection(db, "properties"));
      const propertyList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProperties(propertyList);
    } catch (error) {
      console.error("Error adding property:", error);
      alert("Failed to add property. Only an admin can add properties.");
    }
  };

  return (
    <div className="properties-page">
      {/* Hero Section */}
      <section className="hero">
        <h1>Explore Our Properties</h1>
        <p>Find your perfect home or investment property with ARK Investments.</p>
      </section>

      {/* Add Property Section: only admins see it, and firestore.rules enforces it */}
      {isAdmin && (
      <section className="add-property">
    <div className="add-property-card">
    <h2>Add a New Property</h2>
    <form onSubmit={handleSubmit} className="add-property-form">
      <label>
        Property Name:
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Description:
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>
      </label>
      <label>
        Price:
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Image URL:
        <input
          type="url"
          name="image"
          value={formData.image}
          onChange={handleChange}
          required
        />
      </label>
      <button type="submit" className="add-property-btn">
        Add Property
      </button>
    </form>
  </div>
</section>
      )}

      {/* Properties Section */}
      <section className="properties-list">
        <h2>Available Properties</h2>
        {!loading && properties.length > 0 && (
          <form className="property-filters" onSubmit={(e) => e.preventDefault()} role="search">
            <label className="filter-search">
              <span>Search</span>
              <input
                type="search"
                placeholder="Name, area or feature"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <label>
              <span>Min price ($)</span>
              <input type="number" min="0" inputMode="numeric" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
            </label>
            <label>
              <span>Max price ($)</span>
              <input type="number" min="0" inputMode="numeric" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </label>
            <label className="filter-sort">
              <span>Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {Object.entries(SORTS).map(([key, { label }]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </label>
            <p className="filter-count" aria-live="polite">
              Showing {shown.length} of {properties.length}
              {filtersOn && (
                <button type="button" className="filter-clear" onClick={clearFilters}>Clear</button>
              )}
            </p>
          </form>
        )}
        {loading ? (
          <p className="loading-message">Loading properties...</p>
        ) : shown.length > 0 ? (
          <div className="property-cards">
            {shown.map((property) => (
              <div key={property.id} className="property-card">
                {/* Check if the image URL is valid */}
                <img
                  src={property.image || fallbackImage}
                  alt={property.name}
                  className="property-image"
                  loading="lazy"
                  onError={(e) => {
                    // Show the local photo once if the link is broken (no retry loop).
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallbackImage;
                  }}
                />
                <h3>{property.name}</h3>
                <p className="property-description">{property.description}</p>
                <p className="property-price">${Number(property.price ?? 0).toLocaleString()}</p>
                <Link to={`/properties/${property.id}`} className="view-details-btn">
                  View Details
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-properties-message">
            {properties.length > 0
              ? "No properties match your search. Try fewer words or a wider price range."
              : "No properties available at the moment. Please check back later."}
          </p>
        )}
      </section>
    </div>
  );
};

export default Properties;
