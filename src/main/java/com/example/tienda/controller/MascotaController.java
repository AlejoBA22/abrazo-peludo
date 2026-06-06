package com.example.tienda.controller;

import com.example.tienda.model.Mascota;
import com.example.tienda.repository.MascotaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class MascotaController {

    @Autowired
    private MascotaRepository mascotaRepository;

    @GetMapping("/mascotas")
    public List<Mascota> listarMascotas() {
        return mascotaRepository.findAll();
    }
}