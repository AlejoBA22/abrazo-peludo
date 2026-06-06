package com.example.tienda.controller;

import com.example.tienda.model.Cita;
import com.example.tienda.repository.CitaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class CitaController {

    @Autowired
    private CitaRepository citaRepository;

    @PostMapping("/cita")
    public String agendarCita(@RequestParam String nombreDueno,
                               @RequestParam String telefono,
                               @RequestParam String nombreMascota,
                               @RequestParam String servicio,
                               @RequestParam String fecha,
                               @RequestParam String hora) {
        Cita c = new Cita();
        c.setNombreDueno(nombreDueno);
        c.setTelefono(telefono);
        c.setNombreMascota(nombreMascota);
        c.setServicio(servicio);
        c.setFecha(fecha);
        c.setHora(hora);
        citaRepository.save(c);
        return "ok";
    }

    @GetMapping("/citas")
    public List<Cita> listarCitas() {
        return citaRepository.findAll();
    }
}