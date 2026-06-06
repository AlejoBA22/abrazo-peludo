package com.example.tienda.repository;

import com.example.tienda.model.Adopcion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdopcionRepository extends JpaRepository<Adopcion, Integer> {
}