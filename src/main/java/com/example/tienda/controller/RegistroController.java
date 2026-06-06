package com.example.tienda.controller;

import com.example.tienda.model.Usuario;
import com.example.tienda.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class RegistroController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PostMapping("/registro")
    public String registrar(@RequestParam String usuario,
                            @RequestParam String contrasena,
                            @RequestParam String email) {
        Usuario u = new Usuario();
        u.setUsuario(usuario);
        u.setContrasena(contrasena);
        u.setEmail(email);
        usuarioRepository.save(u);
        return "ok";
    }
}