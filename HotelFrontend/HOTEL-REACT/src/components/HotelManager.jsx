import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './style.css'

const HotelManager = () => {
  const [hotels, setHotels] = useState([])
  const [hotel, setHotel] = useState({
    id: '',
    name: '',
    location: '',
    rating: '',
    roomsAvailable: '',
    pricePerNight: '',
    contact: '',
    email: ''
  })
  const [idToFetch, setIdToFetch] = useState('')
  const [fetchedHotel, setFetchedHotel] = useState(null)
  const [message, setMessage] = useState('')
  const [editMode, setEditMode] = useState(false)

const baseUrl = import.meta.env.VITE_API_URL


  useEffect(() => {
    fetchAllHotels()
  }, [])

  const fetchAllHotels = async () => {
    try {
      const res = await axios.get(`${baseUrl}/all`)
      setHotels(res.data)
    } catch {
      setMessage('Error: Failed to fetch hotels.')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setHotel((prev) => ({ ...prev, [name]: value }))
  }

  const validateForm = () => {
    for (let key in hotel) {
      if (!hotel[key] || hotel[key].toString().trim() === '') {
        setMessage(`Error: Please fill out the ${key} field.`)
        return false
      }
    }
    return true
  }

  const addHotel = async () => {
    if (!validateForm()) return
    try {
      await axios.post(`${baseUrl}/add`, hotel)
      setMessage('Hotel added successfully.')
      fetchAllHotels()
      resetForm()
    } catch {
      setMessage('Error: Could not add hotel.')
    }
  }

  const updateHotel = async () => {
    if (!validateForm()) return
    try {
      await axios.put(`${baseUrl}/update`, hotel)
      setMessage('Hotel updated successfully.')
      fetchAllHotels()
      resetForm()
    } catch {
      setMessage('Error: Could not update hotel.')
    }
  }

  const deleteHotel = async (id) => {
    try {
      const res = await axios.delete(`${baseUrl}/delete/${id}`)
      setMessage(res.data || 'Hotel deleted successfully.')
      fetchAllHotels()
    } catch {
      setMessage('Error: Could not delete hotel.')
    }
  }

  const getHotelById = async () => {
    try {
      const res = await axios.get(`${baseUrl}/get/${idToFetch}`)
      setFetchedHotel(res.data)
      setMessage('')
    } catch {
      setFetchedHotel(null)
      setMessage('Error: Hotel not found.')
    }
  }

  const handleEdit = (h) => {
    setHotel(h)
    setEditMode(true)
    setMessage(`Editing hotel with ID ${h.id}`)
  }

  const resetForm = () => {
    setHotel({
      id: '',
      name: '',
      location: '',
      rating: '',
      roomsAvailable: '',
      pricePerNight: '',
      contact: '',
      email: ''
    })
    setEditMode(false)
  }

  const messageClass = message.toLowerCase().includes('error') ? 'error' : 'success'

  return (
    <div className="student-container">
      {message && <div className={`message-banner ${messageClass}`}>{message}</div>}

      <h2>Hotel Management</h2>

      <div>
        <h3>{editMode ? 'Edit Hotel' : 'Add Hotel'}</h3>

        <div className="form-grid">
          <input type="number" name="id" placeholder="ID" value={hotel.id} onChange={handleChange} />
          <input type="text" name="name" placeholder="Hotel Name" value={hotel.name} onChange={handleChange} />
          <input type="text" name="location" placeholder="Location" value={hotel.location} onChange={handleChange} />
          <input type="number" name="rating" placeholder="Rating (1-5)" value={hotel.rating} onChange={handleChange} />
          <input type="number" name="roomsAvailable" placeholder="Rooms Available" value={hotel.roomsAvailable} onChange={handleChange} />
          <input type="number" name="pricePerNight" placeholder="Price per Night" value={hotel.pricePerNight} onChange={handleChange} />
          <input type="text" name="contact" placeholder="Contact" value={hotel.contact} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={hotel.email} onChange={handleChange} />
        </div>

        <div className="btn-group">
          {!editMode ? (
            <button className="btn-blue" onClick={addHotel}>
              Add Hotel
            </button>
          ) : (
            <>
              <button className="btn-green" onClick={updateHotel}>
                Update Hotel
              </button>
              <button className="btn-gray" onClick={resetForm}>
                Cancel
              </button>
            </>
          )}
        </div>
      </div>

      <div>
        <h3>Get Hotel By ID</h3>
        <input type="number" value={idToFetch} onChange={(e) => setIdToFetch(e.target.value)} placeholder="Enter ID" />
        <button className="btn-blue" onClick={getHotelById}>
          Fetch
        </button>

        {fetchedHotel && (
          <div>
            <h4>Hotel Found:</h4>
            <pre>{JSON.stringify(fetchedHotel, null, 2)}</pre>
          </div>
        )}
      </div>

      <div>
        <h3>All Hotels</h3>
        {hotels.length === 0 ? (
          <p>No hotels found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  {Object.keys(hotel).map((key) => (
                    <th key={key}>{key}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((h) => (
                  <tr key={h.id}>
                    {Object.keys(hotel).map((key) => (
                      <td key={key}>{h[key]}</td>
                    ))}
                    <td>
                      <div className="action-buttons">
                        <button className="btn-green" onClick={() => handleEdit(h)}>
                          Edit
                        </button>
                        <button className="btn-red" onClick={() => deleteHotel(h.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default HotelManager
