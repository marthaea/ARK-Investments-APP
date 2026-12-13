import React from "react";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

const PropertyDetails = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const docSnap = await getDoc(doc(db, "properties", id));
                if (docSnap.exists()) {
                    setProperty(docSnap.data());
                } else {
                    setNotFound(true);
                }
            } catch (error) {
                console.error("Error loading property:", error);
                setNotFound(true);
            }
        };
        fetchProperty();
    }, [id]);

    if (notFound) {
        return (
            <div className="property-details">
                <p>We couldn't find that property.</p>
                <Link to="/properties">Back to properties</Link>
            </div>
        );
    }

    return property ? (
        <div className="property-details">
            {property.image && (
                <img src={property.image} alt={property.name} className="property-details-image" />
            )}
            <h2>{property.name}</h2>
            <p>{property.description}</p>
            <p className="property-price">Price: ${Number(property.price ?? 0).toLocaleString()}</p>
            <Link to={`/booktour?property=${encodeURIComponent(property.name ?? "")}`}>Book a tour</Link>
        </div>
    ) : (
        <p className="property-details">Loading property details...</p>
    );
};

export default PropertyDetails;
