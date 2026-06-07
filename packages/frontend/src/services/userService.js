
export const getUserByToken = async (token) => {

    if(token !== 'abc123') return null;

    const user = {
        id: 1,
        nombre: 'Lucca Bertani',
        username: "LuccaTarta",
        rol: 'Paciente',
        especialidades: ['Cardiología', 'Cirugía General'],
        practicas: ['Electrocardiograma', 'Ecografía Abdominal'],
        antiguedad: 5,
        telefono: '123456789',
        direccion: 'Calle Falsa 123',
        email: 'luccajbertani@gmail.com',
        avatar: '/chiqui.jpg'
    }

    return user;
}