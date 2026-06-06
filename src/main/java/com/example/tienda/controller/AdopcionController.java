package com.example.tienda.controller;

import com.example.tienda.model.Adopcion;
import com.example.tienda.repository.AdopcionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class AdopcionController {

    @Autowired
    private AdopcionRepository adopcionRepository;

    @PostMapping("/adopcion")
    public String solicitar(@RequestParam int mascotaId,
                            @RequestParam String mascotaNombre,
                            @RequestParam String nombreCompleto,
                            @RequestParam String cedula,
                            @RequestParam String telefono,
                            @RequestParam String email,
                            @RequestParam String direccion,
                            @RequestParam String tipoVivienda,
                            @RequestParam String otrosMascotas) {
        Adopcion a = new Adopcion();
        a.setMascotaId(mascotaId);
        a.setMascotaNombre(mascotaNombre);
        a.setNombreCompleto(nombreCompleto);
        a.setCedula(cedula);
        a.setTelefono(telefono);
        a.setEmail(email);
        a.setDireccion(direccion);
        a.setTipoVivienda(tipoVivienda);
        a.setOtrosMascotas(otrosMascotas);
        adopcionRepository.save(a);
        return "ok";
    }

    @GetMapping("/adopciones")
    public List<Adopcion> listarAdopciones() {
        return adopcionRepository.findAll();
    }
}