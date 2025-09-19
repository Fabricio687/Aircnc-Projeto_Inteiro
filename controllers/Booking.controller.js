const Booking = require('../models/Booking');

const store = async (req,res) =>{
    const { user_id } = req.headers;
    const { spot_id } = req.params;
    const { date } = req.body;

    const booking = await Booking.create({
        user: user_id,
        spot: spot_id,
        date,
    })

    await booking.populate(['spot', 'user'])

    const ownerSocket = req.connectedUsers[booking.spot.user];

    // --- ADICIONE ESTES LOGS PARA DEPURAR ---
    console.log('--- NOVA SOLICITAÇÃO DE RESERVA ---');
    console.log('ID do Dono do Spot:', String(booking.spot.user));
    console.log('Todos os Sockets conectados:', req.connectedUsers);
    console.log('Socket ID do Dono encontrado:', ownerSocket);
    // -----------------------------------------

    if (ownerSocket) {
        req.io.to(ownerSocket).emit('booking_request', booking);
        console.log('>>> Evento "booking_request" EMITIDO para o socket:', ownerSocket);
    } else {
        console.log('XXX Dono do spot não está conectado via socket. Evento não foi emitido.');
    }
    
    return res.json(booking)
}

const storeApproval = async(req,res) =>{
    const { booking_id } = req.params;

    await Booking.updateOne(
        {_id: booking_id},
        { $set:{ approved: true} }
    )
    
    const booking = await Booking.findById(booking_id).populate('spot')

    const bookingUserSocket = req.connectedUsers[booking.user]

    if (bookingUserSocket) {
        req.io.to(bookingUserSocket).emit('booking_response', booking)
    }
   
    return res.json(booking);
}

const storeRejection = async(req,res) =>{
    const { booking_id } = req.params;

    await Booking.updateOne(
        {_id: booking_id},
        { $set:{ approved: false} }
    )
    
    const booking = await Booking.findById(booking_id).populate('spot')

    const bookingUserSocket = req.connectedUsers[booking.user]

    if (bookingUserSocket) {
        req.io.to(bookingUserSocket).emit('booking_response', booking)
    }

    return res.json(booking);    
}

module.exports = { store, storeApproval, storeRejection }