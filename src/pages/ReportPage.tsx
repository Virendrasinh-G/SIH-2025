import React, { useState, useRef } from "react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Camera, Upload, AlertCircle } from "lucide-react";

// Hazards examples
const eventTypes = [
  "Tsunami",
  "Storm Surge",
  "High Waves",
  "Flooding",
  "Saltwater Intrusion",
  "Tidal Flooding",
  "Other"
];

const ReportPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [locationText, setLocationText] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const fileInputGalleryRef = useRef<HTMLInputElement>(null);
  const fileInputCameraRef = useRef<HTMLInputElement>(null);

  // Handle photo uploads (gallery/camera)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(Array.from(e.target.files));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files) setFiles(Array.from(e.dataTransfer.files));
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  // Form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((res) => setTimeout(res, 1800));
    alert("Report submitted successfully! Thank you for helping protect our oceans.");
    setIsSubmitting(false);
  };

  return (
    <>
      <Navigation />
      <main style={{
        minHeight: "80vh",
        background: "#131016",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem 0"
      }}>
        <Card style={{
          background: "#181022",
          maxWidth: 750,
          width: "100%",
          padding: "2rem",
          borderRadius: "16px",
          color: "#eee"
        }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2 style={{ color: "#a78bfa", fontWeight: 700, fontSize: "2.2rem" }}>
              Report Ocean Hazard
            </h2>
            <p style={{ color: "#c9b8e7", fontSize: "1.15rem" }}>
              Help protect marine life by reporting environmental hazards you observe.
            </p>
          </div>
          <form onSubmit={handleSubmit}>

            {/* Event Type */}
            <Label htmlFor="event-type">Event Type *</Label>
            <Select value={selectedEvent} onValueChange={setSelectedEvent} required>
              <SelectTrigger id="event-type">
                <SelectValue placeholder="Select hazard type" />
              </SelectTrigger>
              <SelectContent>
                {eventTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Manual Location */}
            <Label htmlFor="location" style={{ marginTop: "1.5rem" }}>Location *</Label>
            <Input
              id="location"
              type="text"
              placeholder="Enter location (e.g. city, beach, village)"
              value={locationText}
              onChange={e => setLocationText(e.target.value)}
              style={{ marginBottom: "0.5rem" }}
              required
            />

            {/* Description */}
            <Label htmlFor="desc">Description *</Label>
            <Textarea
              id="desc"
              placeholder="Describe what you observed... Include details about the hazard, its extent, and any immediate concerns."
              required
              value={description}
              onChange={e => setDescription(e.target.value)}
              style={{ marginBottom: "1rem", background: "#201838", color: "#eee" }}
            />

            {/* Photo/Video Upload: two buttons */}
            <Label>Photo/Video Evidence</Label>
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              style={{
                border: "2px dashed #a78bfa",
                borderRadius: "12px",
                padding: "1.2rem",
                textAlign: "center",
                background: "#1c1533",
                marginBottom: "1rem",
                cursor: "pointer"
              }}
            >
              <Upload style={{ color: "#a78bfa", fontSize: "1.7rem", marginBottom: "0.7rem" }} />
              <div style={{ marginBottom: ".7rem", fontSize: "1.06rem" }}>
                Drag and drop images, or use the buttons below
              </div>
              <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", marginBottom: "1rem" }}>
                {/* Choose from Gallery */}
                <Button
                  type="button"
                  variant="ghost"
                  style={{
                    background: "#31167a",
                    color: "#fff",
                    borderRadius: "8px",
                    minWidth: "160px"
                  }}
                  onClick={() => fileInputGalleryRef.current && fileInputGalleryRef.current.click()}
                >
                  <Upload className="mr-2" /> Choose from Gallery
                </Button>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputGalleryRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
                {/* Take Photo (camera) */}
                <Button
                  type="button"
                  variant="ghost"
                  style={{
                    background: "#7c3aed",
                    color: "#fff",
                    borderRadius: "8px",
                    minWidth: "160px"
                  }}
                  onClick={() => fileInputCameraRef.current && fileInputCameraRef.current.click()}
                >
                  <Camera className="mr-2" /> Take Photo
                </Button>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  ref={fileInputCameraRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
              </div>
              {files.length > 0 && (
                <div style={{ marginTop: "1rem", fontSize: "0.97rem", color: "#ddd" }}>
                  <strong>Selected files:</strong> {files.map(f => f.name).join(", ")}
                </div>
              )}
            </div>

            {/* Emergency Info */}
            <div style={{
              background: "#29153c",
              padding: "1rem",
              borderRadius: "9px",
              color: "#f87171",
              fontWeight: 700,
              marginBottom: "1.25rem",
              fontSize: "1.0rem",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem"
            }}>
              <AlertCircle /> Emergency Situations: For immediate threats to human safety or major environmental disasters, contact local emergency services directly.
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              style={{
                background: "linear-gradient(90deg,#a78bfa 10%,#7c3aed 80%)",
                color: "#fff",
                paddingTop: "0.7rem",
                paddingBottom: "0.7rem",
                fontWeight: 700,
                fontSize: "1.13rem",
                borderRadius: "8px",
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting Report..." : "Submit Ocean Hazard Report"}
            </Button>
          </form>
        </Card>
      </main>
      <Footer />
    </>
  );
};

export default ReportPage;
