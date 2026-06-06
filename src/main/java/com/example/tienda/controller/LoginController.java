package com.example.tienda.controller;

import com.example.tienda.model.Usuario;
import com.example.tienda.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class LoginController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @GetMapping("/principal")
    public String loginGet(@RequestParam String usuario,
                           @RequestParam String contrasena) {
        Usuario u = usuarioRepository.findByUsuarioAndContrasena(usuario, contrasena);
        if (u != null) {
            return "ok";
        } else {
            return "error";
        }
    }

    @PostMapping("/principal")
    public String loginPost(@RequestParam String usuario,
                            @RequestParam String contrasena) {
        Usuario u = usuarioRepository.findByUsuarioAndContrasena(usuario, contrasena);
        if (u != null) {
            return "ok";
        } else {
            return "error";
        }
    }
}